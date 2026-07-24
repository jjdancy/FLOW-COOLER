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
};

/**
 * In-memory order store for fulfilled Stripe checkouts.
 * Use a database in production if you need durable storage across deploys.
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
