import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";
import { SplitReveal } from "@/components/split-reveal";

/**
 * Manifesto block: a short statement set large and revealed word by word.
 * Copy lives in product.manifesto so it sits with the specs it draws on.
 */
export function Statement() {
  return (
    <section className="bg-background py-12 sm:py-14 lg:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="label-caps text-[11px] tracking-[0.28em] text-brand">
            {product.brand} · {product.manufacturer} · {product.certificate}
          </p>
        </FadeIn>
        <SplitReveal
          stagger={0.045}
          delay={0.1}
          className="headline mt-8 max-w-[25ch] text-[clamp(2.25rem,6vw,4.5rem)] text-balance text-foreground"
        >
          {product.manifesto}
        </SplitReveal>
      </div>
    </section>
  );
}
