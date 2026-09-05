import { product } from "@/data/product";
import { CtaLink } from "@/components/cta-link";
import { FadeIn } from "@/components/fade-in";

export function FinalCta() {
  return (
    <section className="bg-background py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="label-caps text-[11px] tracking-[0.28em] text-brand">
            {product.presale.badge} · ships {product.presale.shipWindow}
          </p>
          <h2 className="headline mt-8 max-w-4xl text-[clamp(2.75rem,8vw,5.5rem)] text-foreground">
            Take the {product.name} outdoors
          </h2>
          <p className="mt-9 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {product.iceRetention} ice retention. {product.capacity} capacity.
            Waterproof, insulated, and sound-ready, from {product.priceDisplay}.
            Reserve 1–{product.checkout.maxQuantity} units with a{" "}
            {product.presale.depositDisplay} per-unit deposit — the balance is
            charged before your order ships.
          </p>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaLink href={product.ctas.preSale.href}>
              {product.ctas.preSale.label}
            </CtaLink>
            <CtaLink href={product.ctas.wholesale.href} variant="outline">
              {product.ctas.wholesale.label}
            </CtaLink>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
