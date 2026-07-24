import type { Metadata } from "next";
import { product } from "@/data/product";
import { CtaLink } from "@/components/cta-link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: `Checkout cancelled · ${product.brand}`,
  description: "Your checkout was cancelled. No payment was taken.",
};

export default function CancelPage() {
  return (
    <PageShell>
      <div className="mx-auto flex max-w-2xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          Checkout cancelled
        </p>
        <h1 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
          No worries. Nothing was charged.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          You left checkout before completing payment. Your {product.name} is
          still available whenever you’re ready.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaLink
            href={product.ctas.buyNow.href}
            className="bg-brand text-white hover:bg-brand/90"
          >
            Return to checkout
          </CtaLink>
          <CtaLink
            href="/"
            variant="outline"
            className="border-border bg-transparent text-foreground hover:bg-muted"
          >
            Back to product page
          </CtaLink>
        </div>
      </div>
    </PageShell>
  );
}
