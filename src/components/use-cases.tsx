import Image from "next/image";
import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";

type UseCase = (typeof product.useCases)[number];
type FeaturedUseCase = Extract<UseCase, { image: string }>;

function hasImage(useCase: UseCase): useCase is FeaturedUseCase {
  return "image" in useCase && typeof useCase.image === "string";
}

export function UseCases() {
  const featured = product.useCases.filter(hasImage);
  const rest = product.useCases.filter((item) => !hasImage(item));

  return (
    <section id="use-cases" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="headline max-w-4xl text-[clamp(2.5rem,7vw,5rem)] text-foreground">
            Made for the days you actually live
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {featured.map((useCase, index) => (
            <FadeIn key={useCase.title} delayMs={index * 80}>
              <article className="group">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-card">
                  <Image
                    src={useCase.image}
                    alt={useCase.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  {/* Source photos carry a baked-in white corner; this vignette
                      settles them onto the dark ground. */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top_left,var(--background)_2%,color-mix(in_oklab,var(--background)_70%,transparent)_28%,transparent_52%)]"
                  />
                </div>
                <h3 className="headline mt-7 text-2xl text-foreground sm:text-3xl">
                  {useCase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {useCase.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delayMs={120} className="mt-20">
          <p className="label-caps text-[11px] tracking-[0.28em] text-brand">
            Also for
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {rest.map((useCase) => (
              <li
                key={useCase.title}
                className="min-w-0 border-t border-foreground/25 pt-5"
              >
                <p className="headline text-lg text-foreground">
                  {useCase.title === "Hiking staging" ? "Hiking" : useCase.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {useCase.description}
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
