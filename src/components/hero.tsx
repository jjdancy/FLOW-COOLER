"use client";

import Image from "next/image";
import { product } from "@/data/product";
import { BuyControls } from "@/components/buy-controls";
import { ColorSelector } from "@/components/color-selector";
import { useColor } from "@/components/color-provider";

export function Hero() {
  const { variant } = useColor();
  const heroImage = variant.image;

  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-background text-foreground"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_52%,rgba(59,130,246,0.16),transparent_34%)]" />
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-end gap-10 px-4 pt-32 pb-28 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-8 lg:pt-40 lg:pb-20">
        <div className="animate-rise order-2 lg:order-1">
          <p className="label-caps mb-5 text-[11px] tracking-[0.28em] text-brand">
            Model {product.model} · {product.capacity}
          </p>

          <h1 className="headline max-w-2xl text-[clamp(2.75rem,8vw,5.25rem)] text-balance">
            {product.tagline}
          </h1>

          <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            The {product.name}: {product.capacity}, waterproof &amp; insulated,
            with dual built-in speakers for sports, BBQs, travel, and camping.
          </p>

          <div className="mt-8 flex flex-wrap items-baseline gap-3">
            <span className="headline text-4xl">{product.priceDisplay}</span>
            <span className="text-sm text-muted-foreground line-through">
              {product.compareAtPriceDisplay}
            </span>
            <span className="label-caps text-xs tracking-[0.18em] text-brand">
              each
            </span>
          </div>

          <ColorSelector className="mt-7" />

          <BuyControls />

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {product.trustBadges.map((badge) => (
              <li
                key={badge}
                className="label-caps text-[11px] tracking-[0.16em] text-muted-foreground"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-float order-1 lg:order-2">
          <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
            <Image
              key={heroImage.src}
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              className="animate-fade-in object-contain drop-shadow-[0_40px_80px_rgba(59,130,246,0.35)]"
              sizes="(max-width: 1024px) 90vw, 480px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
