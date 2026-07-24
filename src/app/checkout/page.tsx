import type { Metadata } from "next";
import { getVariant, product } from "@/data/product";
import { CheckoutForm } from "@/components/checkout-form";
import { PageShell } from "@/components/page-shell";
import { clamp } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Checkout · ${product.brand} ${product.name}`,
  description: `Secure checkout for the ${product.brand} ${product.name}.`,
};

type CheckoutPageProps = {
  searchParams: Promise<{ quantity?: string; color?: string }>;
};

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const params = await searchParams;
  const parsed = Number(params.quantity);
  const initialQuantity = clamp(
    Number.isFinite(parsed) ? parsed : product.checkout.defaultQuantity,
    product.checkout.minQuantity,
    product.checkout.maxQuantity
  );
  const initialColor = getVariant(params.color).id;

  return (
    <PageShell showBuy={false}>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            Checkout
          </p>
          <h1 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">
            Order the {product.name}
          </h1>
          <p className="mt-3 text-muted-foreground">
            Confirm your details, choose shipping, then pay securely with Stripe.
            You can still change quantity (1–
            {product.checkout.maxQuantity}) on the Stripe Checkout page.
          </p>
        </div>
        <CheckoutForm
          initialQuantity={initialQuantity}
          initialColor={initialColor}
        />
      </div>
    </PageShell>
  );
}
