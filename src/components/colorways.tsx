"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";
import { useQuantity } from "@/components/quantity-provider";
import { SwapLabel } from "@/components/swap-label";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Bucks' "Choose your weapon" product grid, mapped to the two purchasable finishes. */
export function Colorways() {
  const { quantity } = useQuantity();
  const [pendingId, setPendingId] = useState<string | null>(null);

  return (
    <section id="colorways" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="headline text-[clamp(2.5rem,7vw,5rem)] text-foreground">
            Choose
            <br />
            your weapon
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:gap-14">
          {product.variants.map((variant, index) => (
            <FadeIn key={variant.id} delayMs={index * 90}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-square overflow-hidden rounded-lg border border-border bg-card">
                  <Image
                    src={variant.image.src}
                    alt={variant.image.alt}
                    fill
                    className="object-contain p-6 transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>

                <h3 className="headline mt-8 text-3xl text-foreground sm:text-4xl">
                  {variant.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {product.capacity} · {product.iceRetention} · {product.weight.kg}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href={`${product.ctas.buyNow.href}?quantity=${quantity}&color=${variant.id}`}
                    onClick={() => setPendingId(variant.id)}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "label-caps h-13 rounded-lg px-7 text-base"
                    )}
                  >
                    <SwapLabel
                      idle={`Buy ${variant.name}`}
                      pending="Hold tight"
                      isPending={pendingId === variant.id}
                    />
                  </Link>
                  <span className="headline text-2xl text-foreground">
                    {product.priceDisplay}
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
