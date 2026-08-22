import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";

export function Benefits() {
  return (
    <section id="benefits" className="bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {product.benefits.map((benefit, index) => (
            <FadeIn key={benefit.title} delayMs={index * 70}>
              <div className="border-t border-foreground/25 pt-6">
                <h3 className="headline text-xl text-foreground sm:text-2xl">
                  {benefit.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
