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
      className="relative isolate min-h-[100svh] overflow-hidden bg-slate-950 text-white"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(59,130,246,0.28),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(14,165,233,0.12),transparent_45%),linear-gradient(180deg,#020617_0%,#0B1220_45%,#020617_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.18] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-end gap-8 px-4 pt-32 pb-28 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pt-40 lg:pb-16">
        <div className="animate-rise order-2 lg:order-1">
          <h1 className="max-w-xl font-display text-3xl leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl">
            {product.tagline}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
            The {product.name}: {product.capacity}, waterproof & insulated,
            with dual built-in speakers for sports, BBQs, travel, and camping.
          </p>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-3xl tracking-tight">
              {product.priceDisplay}
            </span>
            <span className="text-sm text-white/45 line-through">
              {product.compareAtPriceDisplay}
            </span>
            <span className="text-sm text-blue-300">each</span>
          </div>

          <ColorSelector className="mt-6" />

          <BuyControls />

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {product.trustBadges.map((badge) => (
              <li
                key={badge}
                className="text-xs font-medium tracking-wide text-white/55 uppercase"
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
              className="animate-fade-in object-contain drop-shadow-[0_40px_80px_rgba(37,99,235,0.35)]"
              sizes="(max-width: 1024px) 90vw, 480px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
