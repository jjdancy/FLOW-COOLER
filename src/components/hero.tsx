"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { product } from "@/data/product";
import { useColor } from "@/components/color-provider";
import { SwapLabel } from "@/components/swap-label";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const { variant, variants, colorId, setColorId } = useColor();
  const [pending, setPending] = useState(false);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background text-foreground"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_62%,rgba(59,130,246,0.18),transparent_38%)]" />
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="animate-rise relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pt-28 pb-20 text-center sm:px-6 lg:px-8 lg:pt-28 lg:pb-14">
        <p className="label-caps text-[11px] tracking-[0.32em] text-brand">
          Product No. {product.model}
        </p>

        <h1 className="headline mt-6 max-w-[16ch] text-[clamp(2.75rem,9vw,7rem)] text-balance">
          {product.tagline}
        </h1>

        <div className="relative mt-6 h-[24vh] w-full max-w-2xl sm:h-[26vh]">
          <Image
            key={variant.image.src}
            src={variant.image.src}
            alt={variant.image.alt}
            fill
            priority
            className="animate-fade-in object-contain drop-shadow-[0_36px_70px_rgba(59,130,246,0.38)]"
            sizes="(max-width: 1024px) 92vw, 672px"
          />
        </div>

        <div
          className="mt-7 flex items-center gap-5"
          role="radiogroup"
          aria-label="Colorway"
        >
          {variants.map((item, index) => {
            const isActive = item.id === colorId;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-label={item.name}
                onClick={() => setColorId(item.id)}
                className={cn(
                  "headline text-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 focus-visible:ring-offset-background",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground/50 hover:text-muted-foreground"
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            );
          })}
          <span className="label-caps text-xs tracking-[0.22em] text-muted-foreground">
            {variant.name}
          </span>
        </div>

        <Link
          href={`${product.ctas.buyNow.href}?quantity=${product.checkout.defaultQuantity}&color=${colorId}`}
          onClick={() => setPending(true)}
          className={cn(
            buttonVariants({ size: "lg" }),
            "label-caps mt-8 h-14 gap-3 rounded-lg px-9 text-base"
          )}
        >
          <SwapLabel
            idle={`${product.ctas.buyNow.label} · ${product.priceDisplay}`}
            pending="Hold tight"
            isPending={pending}
          />
        </Link>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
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
    </section>
  );
}
