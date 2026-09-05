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
 * In-memory order store for fulfilled Stripe checkouts.
 * Use a database in production if you need durable storage across deploys —
 * pre-sale orders in particular must outlive a deploy, since the balance is
 * charged weeks after the deposit.
 */
const ordersBySessionId = new Map<string, StoredOrder>();

export function saveOrder(order: StoredOrder): StoredOrder {
  ordersBySessionId.set(order.sessionId, order);
  return order;
}

export function getOrder(sessionId: string): StoredOrder | undefined {
  return ordersBySessionId.get(sessionId);
}

export function listOrders(): StoredOrder[] {
  return Array.from(ordersBySessionId.values()).sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1
  );
}

export function listOrdersAwaitingBalance(): StoredOrder[] {
  return listOrders().filter(
    (order) => order.balanceStatus !== "charged" && order.balanceDue > 0
  );
}

export function updateOrder(
  sessionId: string,
  patch: Partial<StoredOrder>
): StoredOrder | undefined {
  const existing = ordersBySessionId.get(sessionId);
  if (!existing) return undefined;

  const next = { ...existing, ...patch };
  ordersBySessionId.set(sessionId, next);
  return next;
}
