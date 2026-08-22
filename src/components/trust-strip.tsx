import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border sm:grid-cols-3">
        {product.stats.map((stat, index) => (
          <FadeIn
            key={stat.label}
            delayMs={index * 50}
            className="group bg-background px-4 py-9 text-center transition-colors hover:bg-card sm:px-6 sm:py-11"
          >
            <p className="headline text-2xl text-foreground transition-colors group-hover:text-brand sm:text-3xl">
              {stat.value}
            </p>
            <p className="label-caps mt-2.5 text-[11px] tracking-[0.2em] text-muted-foreground">
              {stat.label}
            </p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
