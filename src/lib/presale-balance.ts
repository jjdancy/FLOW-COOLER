import type Stripe from "stripe";
import { formatMoney, product } from "@/data/product";
import {
  getOrder,
  updateOrderBalance,
  type StoredOrder,
} from "@/lib/orders";
import { getStripe } from "@/lib/stripe";

/**
 * Charges the outstanding balance on a pre-order using the card saved during
 * the deposit checkout.
 *
 * This bills a customer without them present, so it is intentionally NOT wired
 * to a public route. Call it from an authenticated admin action, a fulfilment
 * script, or a queue worker — and only after the customer has had the notice
 * period promised in `product.presale.terms`.
 */
export type ChargeBalanceOptions = {
  /**
   * Final amount in cents. Defaults to the stored balance; pass an explicit
   * amount for freight orders, whose shipping is quoted after the pre-order.
   */
  amount?: number;
};

export class PresaleBalanceError extends Error {
  constructor(
    message: string,
    readonly code:
      | "not_found"
      | "already_charged"
      | "nothing_due"
      | "no_saved_card"
      | "declined"
  ) {
    super(message);
    this.name = "PresaleBalanceError";
  }
}

export async function chargePresaleBalance(
  sessionId: string,
  options: ChargeBalanceOptions = {}
): Promise<StoredOrder> {
  const order = await getOrder(sessionId);

  if (!order) {
    throw new PresaleBalanceError(
      `No pre-order found for session ${sessionId}`,
      "not_found"
    );
  }

  if (order.balanceStatus === "charged") {
    throw new PresaleBalanceError(
      `Balance for ${sessionId} was already charged`,
      "already_charged"
    );
  }

  const amount = options.amount ?? order.balanceDue;

  if (amount <= 0) {
    throw new PresaleBalanceError(
      `Nothing left to charge on ${sessionId}`,
      "nothing_due"
    );
  }

  if (!order.stripeCustomerId || !order.paymentMethodId) {
    throw new PresaleBalanceError(
      `No saved card on ${sessionId}; ask the customer to pay the balance via a new Checkout Session`,
      "no_saved_card"
    );
  }

  const stripe = getStripe();

  let paymentIntent: Stripe.PaymentIntent;

  try {
    paymentIntent = await stripe.paymentIntents.create(
      {
        amount,
        currency: order.currency ?? product.currency,
        customer: order.stripeCustomerId,
        payment_method: order.paymentMethodId,
        off_session: true,
        confirm: true,
        description: `${order.productName} pre-order balance (${order.quantity} × ${
          order.colorName ?? "unit"
        })`,
        metadata: {
          order_type: "presale_balance",
          checkout_session_id: order.sessionId,
          sku: order.sku,
          quantity: String(order.quantity),
          deposit_paid: String(order.depositPaid ?? 0),
          balance_charged: String(amount),
          balance_charged_display: formatMoney(amount),
        },
      },
      // Retrying a failed run must not double-charge the customer.
      { idempotencyKey: `presale-balance-${order.sessionId}` }
    );
  } catch (error) {
    // An off-session charge can fail because the card needs the customer
    // present (expired, or the bank wants authentication). Record why, so
    // fulfilment can email them a payment link instead of retrying blindly.
    const message =
      (error as Stripe.errors.StripeError)?.message ??
      (error instanceof Error ? error.message : "Balance charge failed");

    await updateOrderBalance(order, {
      balanceStatus: "failed",
      balanceError: message,
    });

    throw new PresaleBalanceError(message, "declined");
  }

  // Recorded outside the try: if this write fails after a successful charge,
  // the order must not be marked "failed". A rerun within 24 hours replays
  // the same charge via the idempotency key instead of billing again.
  return updateOrderBalance(order, {
    balanceStatus: "charged",
    balancePaymentIntentId: paymentIntent.id,
    balanceChargedAt: new Date().toISOString(),
    balanceError: null,
  });
}
