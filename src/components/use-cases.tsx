import Image from "next/image";
import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";

type UseCase = (typeof product.useCases)[number];
type FeaturedUseCase = Extract<UseCase, { image: string }>;

function hasImage(useCase: UseCase): useCase is FeaturedUseCase {
  return "image" in useCase && typeof useCase.image === "string";
}

export function UseCases() {
  const featured = product.useCases.filter(hasImage);
  const rest = product.useCases.filter((item) => !hasImage(item));

  return (
    <section id="use-cases" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Outdoors"
            title="Made for the days you actually live"
            description="Game day, backyard BBQ, picnic in the park. Cold drinks and a playlist that travels with you."
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featured.map((useCase, index) => (
            <FadeIn key={useCase.title} delayMs={index * 70}>
              <article className="group">
                <div className="relative aspect-square overflow-hidden bg-slate-200">
                  <Image
                    src={useCase.image}
                    alt={useCase.imageAlt}
                    fill
                    className="object-contain transition duration-700 group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="pt-5">
                  <h3 className="font-display text-2xl tracking-tight">
                    {useCase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {useCase.description}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delayMs={120} className="mt-4 border-t border-border pt-6 sm:mt-5 sm:pt-7">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Also for
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {rest.map((useCase) => (
              <li key={useCase.title} className="min-w-0">
                <p className="font-display text-xl tracking-tight text-foreground">
                  {useCase.title === "Hiking staging" ? "Hiking" : useCase.title}
                </p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">
                  {useCase.description}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            <span>Available in</span>
            {product.colors.map((color, index) => (
              <span
                key={color}
                className="inline-flex items-center gap-2 text-foreground"
              >
                {index > 0 ? (
                  <span className="text-muted-foreground" aria-hidden>
                    ·
                  </span>
                ) : null}
                <span
                  className="size-2.5 rounded-full border border-black/10"
                  style={{
                    backgroundColor:
                      color === "White" ? "#F5F6F7" : "#2563EB",
                  }}
                  aria-hidden
                />
                {color}
              </span>
            ))}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
