import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-5">
        {product.stats.map((stat, index) => (
          <FadeIn
            key={stat.label}
            delayMs={index * 50}
            className="bg-white px-3 py-6 text-center sm:px-5 sm:py-7"
          >
            <p className="font-display text-xl tracking-tight text-foreground sm:text-2xl">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              {stat.label}
            </p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
