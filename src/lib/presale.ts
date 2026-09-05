import { clamp } from "@/lib/utils";
import { formatMoney, product } from "@/data/product";

export type PresaleTotals = {
  quantity: number;
  /** Full unit price. The deposit is part of it, not an addition to it. */
  unitPrice: number;
  subtotal: number;
  depositPerUnit: number;
  /** Charged at Stripe Checkout today. */
  depositDueToday: number;
  /** Charged with the balance, once the unit is ready to ship. */
  shipping: number;
  /** Charged off-session before shipping: remaining product cost + shipping. */
  balanceDue: number;
  /** What the customer pays in total across both charges. */
  orderTotal: number;
};

/**
 * A misconfigured deposit above the unit price would produce a negative
 * balance, so the deposit is clamped to the unit price. At the ceiling the
 * pre-sale collects the product cost up front and bills shipping only.
 */
export function getDepositPerUnit(): number {
  return clamp(product.presale.depositPerUnit, 0, product.price);
}

export function getPresaleTotals(
  quantity: number,
  shippingAmount: number
): PresaleTotals {
  const safeQuantity = clamp(
    Math.trunc(quantity) || product.checkout.minQuantity,
    product.checkout.minQuantity,
    product.checkout.maxQuantity
  );
  const depositPerUnit = getDepositPerUnit();
  const subtotal = product.price * safeQuantity;
  const depositDueToday = depositPerUnit * safeQuantity;
  const balanceDue = subtotal - depositDueToday + shippingAmount;

  return {
    quantity: safeQuantity,
    unitPrice: product.price,
    subtotal,
    depositPerUnit,
    depositDueToday,
    shipping: shippingAmount,
    balanceDue,
    orderTotal: subtotal + shippingAmount,
  };
}

/** Freight is quoted after the order, so its "$0" is a placeholder, not free shipping. */
export function isQuotedShipping(shippingMethodId: string): boolean {
  return shippingMethodId === "freight";
}

export function formatShipping(
  shippingAmount: number,
  shippingMethodId: string
): string {
  return isQuotedShipping(shippingMethodId)
    ? "Quoted before shipping"
    : formatMoney(shippingAmount);
}
