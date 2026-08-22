import { z } from "zod";
import { preorder, product } from "@/data/product";

const shippingMethodIds = product.checkout.shippingMethods.map(
  (method) => method.id
) as [string, ...string[]];

const colorIds = product.variants.map((variant) => variant.id) as [
  string,
  ...string[],
];

export const preorderAcknowledgementError =
  "Please confirm you understand this is a pre-order";

export const checkoutSchema = z.object({
  quantity: z
    .number()
    .int()
    .min(product.checkout.minQuantity)
    .max(product.checkout.maxQuantity),
  color: z.enum(colorIds),
  shippingMethodId: z.enum(shippingMethodIds),
  customer: z.object({
    name: z.string().trim().min(2, "Enter your full name"),
    email: z.string().trim().email("Enter a valid email"),
    phone: z.string().trim().min(7, "Enter a valid phone number"),
  }),
  shipping: z.object({
    line1: z.string().trim().min(3, "Enter a street address"),
    line2: z.string().trim().optional(),
    city: z.string().trim().min(2, "Enter a city"),
    state: z.string().trim().min(2, "Enter a state / province"),
    postalCode: z.string().trim().min(3, "Enter a postal code"),
    country: z.string().trim().length(2, "Use a 2-letter country code"),
  }),
  // A pre-order takes payment before the goods exist, so the customer has to
  // tick the disclosure box before we will create a Checkout Session. Checked
  // here rather than only in the form so the API cannot be called around it.
  // Ignored while pre-orders are switched off.
  preorderAcknowledged: z
    .boolean()
    .default(false)
    .refine(
      (value) => !preorder.enabled || value,
      preorderAcknowledgementError
    ),
});

export type CheckoutPayload = z.infer<typeof checkoutSchema>;
