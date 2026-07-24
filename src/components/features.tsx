"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { product } from "@/data/product";
import { useColor } from "@/components/color-provider";
import { ColorSelector } from "@/components/color-selector";
import { CtaLink } from "@/components/cta-link";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";

export function Features() {
  const { variant } = useColor();

  return (
    <section className="overflow-hidden bg-slate-950 py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <FadeIn>
          <div className="space-y-5">
            <div className="relative aspect-square">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[12%] rounded-full bg-brand/30 blur-3xl"
              />
              <Image
                key={variant.image.src}
                src={variant.image.src}
                alt={variant.image.alt}
                fill
                className="animate-fade-in object-contain p-4 drop-shadow-[0_30px_60px_rgba(37,99,235,0.4)] sm:p-6"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
            <ColorSelector theme="dark" />
          </div>
        </FadeIn>

        <FadeIn delayMs={120}>
          <SectionHeading
            light
            eyebrow="Features"
            title="Everything outdoor days demand, in one unit"
            description="Dual speakers, multi-day insulation, waterproof shell, T-latches, and white or blue finishes."
          />

          <ul className="mt-10 space-y-5">
            {product.featureCallouts.map((feature) => (
              <li key={feature.title} className="flex gap-4">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand">
                  <Check className="size-3.5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg tracking-tight">
                    {feature.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <CtaLink
            href={product.ctas.buyNow.href}
            className="mt-10 bg-brand text-white hover:bg-brand/90"
          >
            {product.ctas.buyNow.label}
          </CtaLink>
        </FadeIn>
      </div>
    </section>
  );
}
