import type { Metadata } from "next";
import { product } from "@/data/product";
import { CtaLink } from "@/components/cta-link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Pre-order cancelled",
  description: "Your pre-order was cancelled. No deposit was taken.",
  robots: { index: false, follow: true },
};

export default function CancelPage() {
  return (
    <PageShell>
      <div className="mx-auto flex max-w-2xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="label-caps text-[11px] tracking-[0.28em] text-brand">
          Pre-order cancelled
        </p>
        <h1 className="headline mt-6 text-[clamp(2.25rem,6vw,3.5rem)]">
          No worries. No deposit was taken.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          You left checkout before your deposit was placed, so nothing was
          charged. Your {product.name} reservation is still available whenever
          you’re ready.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaLink href={product.ctas.preSale.href}>Return to pre-order</CtaLink>
          <CtaLink href="/" variant="outline">
            Back to product page
          </CtaLink>
        </div>
      </div>
    </PageShell>
  );
}
