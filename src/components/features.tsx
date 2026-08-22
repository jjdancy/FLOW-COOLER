import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";

export function Features() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="headline text-[clamp(2.5rem,7vw,5rem)] text-foreground">
            Why {product.brand}
          </h2>
        </FadeIn>

        <FadeIn delayMs={90}>
          <p className="headline mt-10 max-w-4xl text-[clamp(1.25rem,2.6vw,2rem)] text-foreground/80">
            Dual speakers, multi-day insulation, waterproof shell, T-latches,
            and white or blue finishes.
          </p>
        </FadeIn>

        <div className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {product.featureCallouts.map((feature, index) => (
            <FadeIn key={feature.title} delayMs={index * 70}>
              <div className="border-t border-foreground/25 pt-6">
                <p className="headline text-3xl text-brand">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="headline mt-5 text-xl text-foreground sm:text-2xl">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
