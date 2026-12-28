import { z } from "zod";
import { product } from "@/data/product";

const shippingMethodIds = product.checkout.shippingMethods.map(
  (method) => method.id
) as [string, ...string[]];

const colorIds = product.variants.map((variant) => variant.id) as [
  string,
  ...string[],
];

export const checkoutSchema = z.object({
  /**
   * Pre-sale orders take a deposit now and charge the balance to the same card
   * later, so explicit consent to that is part of a valid order.
   */
  acceptsPresaleTerms: z.literal(true, {
    error: "Accept the pre-sale terms to continue",
  }),
  quantity: z
    .number()
    .int()
    .min(product.checkout.minQuantity)
    .max(product.checkout.maxQuantity),
  color: z.enum(colorIds),
  shippingMethodId: z.enum(shippingMethodIds),
  customer: z.object({
    name: z.string().trim().min(2, "Enter your full name").max(120, "That name is too long"),
    email: z.string().trim().email("Enter a valid email").max(254, "That email is too long"),
    phone: z.string().trim().min(7, "Enter a valid phone number").max(40, "Enter a valid phone number"),
  }),
  shipping: z.object({
    line1: z.string().trim().min(3, "Enter a street address").max(200, "That address is too long"),
    line2: z.string().trim().max(200, "That address is too long").optional(),
    city: z.string().trim().min(2, "Enter a city").max(100, "That city is too long"),
    state: z.string().trim().min(2, "Enter a state / province").max(100, "That state is too long"),
    postalCode: z.string().trim().min(3, "Enter a postal code").max(20, "That postal code is too long"),
    country: z.string().trim().length(2, "Use a 2-letter country code"),
  }),
});

export type CheckoutPayload = z.infer<typeof checkoutSchema>;
