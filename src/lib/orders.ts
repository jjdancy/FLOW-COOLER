import type Stripe from "stripe";
import { product } from "@/data/product";
import { getPresaleTotals } from "@/lib/presale";
import { getStripe } from "@/lib/stripe";

export type BalanceStatus = "pending" | "charged" | "failed";

export type StoredOrder = {
  sessionId: string;
  paymentIntentId: string | null;
  customerEmail: string | null;
  customerName: string | null;
  sku: string;
  productName: string;
  color: string | null;
  colorName: string | null;
  quantity: number;
  initialQuantity: number | null;
  amountTotal: number | null;
  currency: string | null;
  shippingCountry: string | null;
  createdAt: string;
  /** Pre-sale bookkeeping: the deposit taken now vs. the balance taken later. */
  depositPaid: number | null;
  balanceDue: number;
  balanceStatus: BalanceStatus;
  balancePaymentIntentId: string | null;
  balanceChargedAt: string | null;
  balanceError: string | null;
  shippingMethodId: string | null;
  shippingAmount: number | null;
  /** Saved by Stripe Checkout so the balance can be charged off-session. */
  stripeCustomerId: string | null;
  paymentMethodId: string | null;
};

/**
 * Orders are stored in Stripe, not in this app.
 *
 * A pre-order is its paid Checkout Session: the session metadata holds what
 * was ordered, and the deposit PaymentIntent's metadata holds the balance
 * state (`balance_status`, `balance_payment_intent_id`, ...). Serverless
 * instances keep no memory between requests or deploys, and the balance is
 * charged weeks after the deposit, so the record has to live somewhere that
 * outlasts both. Stripe already keeps every payment permanently, which makes
 * it the one place that cannot drift from what the customer actually paid.
 */

/** Stripe caps each metadata value at 500 characters. */
const METADATA_VALUE_LIMIT = 500;

type BalanceMetadata = {
  balance_status?: BalanceStatus;
  balance_payment_intent_id?: string;
  balance_charged_at?: string;
  balance_error?: string;
};

function idOf(ref: string | { id: string } | null | undefined): string | null {
  if (!ref) return null;
  return typeof ref === "string" ? ref : ref.id;
}

function isBalanceStatus(value: string | undefined): value is BalanceStatus {
  return value === "pending" || value === "charged" || value === "failed";
}

function isPaidPresale(session: Stripe.Checkout.Session): boolean {
  return (
    session.metadata?.order_type === "presale" &&
    session.payment_status === "paid"
  );
}

/** Expects `payment_intent` expanded so the balance state can be read. */
function toOrder(session: Stripe.Checkout.Session): StoredOrder {
  const metadata = session.metadata ?? {};
  const paymentIntent =
    typeof session.payment_intent === "object" ? session.payment_intent : null;
  const balance = (paymentIntent?.metadata ?? {}) as BalanceMetadata;

  // Quantity is fixed on Checkout (adjustable_quantity is off), so the quoted
  // quantity is the charged quantity. The balance is recomputed from it.
  const quantity = Number(metadata.initial_quantity) || 1;
  const shippingAmount = Number(metadata.order_shipping ?? 0);
  const totals = getPresaleTotals(quantity, shippingAmount);
  const balanceStatus = isBalanceStatus(balance.balance_status)
    ? balance.balance_status
    : "pending";

  return {
    sessionId: session.id,
    paymentIntentId: idOf(session.payment_intent),
    customerEmail: session.customer_details?.email ?? session.customer_email,
    customerName:
      metadata.customer_name ?? session.customer_details?.name ?? null,
    sku: metadata.sku ?? product.sku,
    productName: metadata.product_name ?? `${product.brand} ${product.name}`,
    color: metadata.color ?? null,
    colorName: metadata.color_name ?? null,
    quantity: totals.quantity,
    initialQuantity: metadata.initial_quantity
      ? Number(metadata.initial_quantity)
      : null,
    amountTotal: session.amount_total,
    currency: session.currency,
    shippingCountry: metadata.shipping_country ?? null,
    createdAt: new Date(session.created * 1000).toISOString(),
    depositPaid: session.amount_total ?? totals.depositDueToday,
    balanceDue: balanceStatus === "charged" ? 0 : totals.balanceDue,
    balanceStatus,
    balancePaymentIntentId: balance.balance_payment_intent_id || null,
    balanceChargedAt: balance.balance_charged_at || null,
    balanceError: balance.balance_error || null,
    shippingMethodId: metadata.shipping_method ?? null,
    shippingAmount,
    stripeCustomerId: idOf(session.customer),
    paymentMethodId: idOf(paymentIntent?.payment_method),
  };
}

/** A paid pre-order, or undefined if the session is unknown, unpaid, or not a pre-order. */
export async function getOrder(
  sessionId: string
): Promise<StoredOrder | undefined> {
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId, {
      expand: ["payment_intent"],
    });
    return isPaidPresale(session) ? toOrder(session) : undefined;
  } catch (error) {
    if ((error as Stripe.errors.StripeError)?.code === "resource_missing") {
      return undefined;
    }
    throw error;
  }
}

/** Every paid pre-order, newest first. */
export async function listOrders(): Promise<StoredOrder[]> {
  const orders: StoredOrder[] = [];

  for await (const session of getStripe().checkout.sessions.list({
    status: "complete",
    limit: 100,
    expand: ["data.payment_intent"],
  })) {
    if (isPaidPresale(session)) orders.push(toOrder(session));
  }

  return orders.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function listOrdersAwaitingBalance(): Promise<StoredOrder[]> {
  return (await listOrders()).filter(
    (order) => order.balanceStatus !== "charged" && order.balanceDue > 0
  );
}

/**
 * Records balance state on the deposit PaymentIntent. Pass `null` to clear a
 * field (Stripe deletes a metadata key set to an empty string).
 */
export async function updateOrderBalance(
  order: StoredOrder,
  patch: {
    balanceStatus: BalanceStatus;
    balancePaymentIntentId?: string | null;
    balanceChargedAt?: string | null;
    balanceError?: string | null;
  }
): Promise<StoredOrder> {
  if (!order.paymentIntentId) {
    throw new Error(`Pre-order ${order.sessionId} has no deposit payment`);
  }

  const metadata: Record<string, string> = {
    balance_status: patch.balanceStatus,
  };
  if (patch.balancePaymentIntentId !== undefined) {
    metadata.balance_payment_intent_id = patch.balancePaymentIntentId ?? "";
  }
  if (patch.balanceChargedAt !== undefined) {
    metadata.balance_charged_at = patch.balanceChargedAt ?? "";
  }
  if (patch.balanceError !== undefined) {
    metadata.balance_error = (patch.balanceError ?? "").slice(
      0,
      METADATA_VALUE_LIMIT
    );
  }

  await getStripe().paymentIntents.update(order.paymentIntentId, { metadata });

  return (await getOrder(order.sessionId)) ?? order;
}

/**
 * Called from the webhook once a deposit is paid. Links the deposit payment
 * back to its order and marks the balance pending, so the order can be found
 * from either side in the Stripe Dashboard. Safe to repeat: a redelivered
 * event never resets a balance that was already charged or failed.
 */
export async function recordDeposit(
  sessionId: string
): Promise<StoredOrder | undefined> {
  const order = await getOrder(sessionId);
  if (!order?.paymentIntentId) return order;

  const stripe = getStripe();
  const paymentIntent = await stripe.paymentIntents.retrieve(
    order.paymentIntentId
  );

  if (!isBalanceStatus(paymentIntent.metadata.balance_status)) {
    await stripe.paymentIntents.update(order.paymentIntentId, {
      metadata: {
        checkout_session_id: order.sessionId,
        balance_status: "pending",
        balance_due: String(order.balanceDue),
      },
    });
  }

  return order;
}
