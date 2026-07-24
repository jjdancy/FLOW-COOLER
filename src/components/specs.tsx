import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { Separator } from "@/components/ui/separator";

export function Specs() {
  return (
    <section id="specs" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <FadeIn>
            <SectionHeading
              eyebrow="Specifications"
              title="Technical details that matter"
              description="Clear specs for personal buyers and wholesale partners evaluating the Flow Cooler."
            />
          </FadeIn>

          <FadeIn delayMs={100}>
            <dl className="border border-border">
              {product.specs.map((spec, index) => (
                <div key={spec.label}>
                  {index > 0 ? <Separator /> : null}
                  <div className="grid grid-cols-1 gap-1 px-4 py-4 sm:grid-cols-[0.9fr_1.2fr] sm:gap-4 sm:px-6 sm:py-5">
                    <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase sm:text-sm sm:normal-case sm:tracking-normal">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-semibold text-foreground sm:text-base">
                      {spec.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
