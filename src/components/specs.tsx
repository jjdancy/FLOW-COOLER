import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";

export function Specs() {
  return (
    <section id="specs" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
          <FadeIn>
            <h2 className="headline text-[clamp(2.5rem,6vw,4rem)] text-foreground lg:sticky lg:top-28">
              The
              <br />
              numbers
            </h2>
          </FadeIn>

          <FadeIn delayMs={100}>
            <dl>
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 border-t border-border py-5 sm:grid-cols-[0.8fr_1.2fr] sm:gap-6"
                >
                  <dt className="label-caps text-[11px] tracking-[0.18em] text-muted-foreground">
                    {spec.label}
                  </dt>
                  <dd className="text-sm text-foreground sm:text-base">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
