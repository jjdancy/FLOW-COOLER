import { product } from "@/data/product";
import { CtaLink } from "@/components/cta-link";
import { FadeIn } from "@/components/fade-in";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.22),transparent_60%)]" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-xs font-semibold tracking-[0.22em] text-blue-300 uppercase">
            Ready when you are
          </p>
          <h2 className="mt-4 font-display text-3xl tracking-tight text-balance sm:text-4xl md:text-5xl">
            Take the {product.name} outdoors
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            {product.iceRetention} ice retention. {product.capacity} capacity.
            Waterproof, insulated, and sound-ready, from {product.priceDisplay}.
            Order 1–{product.checkout.maxQuantity} units.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaLink
              href={product.ctas.buyNow.href}
              className="bg-brand text-white hover:bg-brand/90"
            >
              {product.ctas.buyNow.label}
            </CtaLink>
            <CtaLink
              href={product.ctas.wholesale.href}
              variant="outline"
              className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              {product.ctas.wholesale.label}
            </CtaLink>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
