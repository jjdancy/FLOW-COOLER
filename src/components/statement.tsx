import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";
import { SplitReveal } from "@/components/split-reveal";

/**
 * Manifesto block: one sentence set enormous, revealed word by word.
 * Copy comes straight from the product description; nothing invented here.
 */
export function Statement() {
  return (
    <section className="bg-background py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SplitReveal className="headline max-w-5xl text-[clamp(1.75rem,4.6vw,3.5rem)] text-foreground">
          {product.description}
        </SplitReveal>
        <FadeIn delayMs={120}>
          <p className="label-caps mt-12 text-[11px] tracking-[0.28em] text-brand">
            {product.brand} · {product.manufacturer} · {product.certificate}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
