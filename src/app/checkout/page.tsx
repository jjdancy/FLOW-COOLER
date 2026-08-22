import type { Metadata } from "next";
import { getVariant, preorder, product } from "@/data/product";
import { CheckoutForm } from "@/components/checkout-form";
import { PageShell } from "@/components/page-shell";
import { PreorderNotice } from "@/components/preorder-notice";
import { clamp } from "@/lib/utils";

export const metadata: Metadata = {
  title: preorder.enabled
    ? `Pre-order · ${product.brand} ${product.name}`
    : `Checkout · ${product.brand} ${product.name}`,
  description: preorder.enabled
    ? `Pre-order the ${product.brand} ${product.name}. Ships ${preorder.estimatedShipDisplay}.`
    : `Secure checkout for the ${product.brand} ${product.name}.`,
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
          <p className="label-caps text-[11px] tracking-[0.28em] text-brand">
            {preorder.enabled ? preorder.badge : "Checkout"}
          </p>
          <h1 className="headline mt-5 text-[clamp(2rem,5vw,3rem)]">
            {preorder.enabled ? "Pre-order" : "Order"} the {product.name}
          </h1>
          <p className="mt-5 text-muted-foreground">
            Confirm your details, choose shipping, then pay securely with Stripe.
            You can still change quantity (1–
            {product.checkout.maxQuantity}) on the Stripe Checkout page.
          </p>
          <PreorderNotice variant="line" className="mt-4" />
        </div>
        <CheckoutForm
          initialQuantity={initialQuantity}
          initialColor={initialColor}
        />
      </div>
    </PageShell>
  );
}
