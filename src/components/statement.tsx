import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";
import { SplitReveal } from "@/components/split-reveal";

/**
 * Manifesto block: a short statement set large and revealed word by word.
 * Copy lives in product.manifesto so it sits with the specs it draws on.
 */
export function Statement() {
  return (
    <section className="bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SplitReveal
          stagger={0.045}
          className="headline max-w-[25ch] text-[clamp(2.25rem,6vw,4.5rem)] text-balance text-foreground"
        >
          {product.manifesto}
        </SplitReveal>
        <FadeIn delayMs={160}>
          <p className="label-caps mt-10 text-[11px] tracking-[0.28em] text-brand">
            {product.brand} · {product.manufacturer} · {product.certificate}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
