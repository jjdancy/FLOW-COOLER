"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { formatMoney, product } from "@/data/product";
import { SplitReveal } from "@/components/split-reveal";
import { useQuantity } from "@/components/quantity-provider";
import { SwapLabel } from "@/components/swap-label";
import { buttonVariants } from "@/components/ui/button";
import { gsap, useGSAP, withMotion } from "@/lib/gsap";
import { getDepositPerUnit } from "@/lib/presale";
import { cn } from "@/lib/utils";

/** Product-card grid modelled on the reference site's variant picker. */
export function Colorways() {
  const { quantity } = useQuantity();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = withMotion(() => {
        gsap.from(gridRef.current!.children, {
          y: 56,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: gridRef }
  );

  return (
    <section id="colorways" className="bg-background py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SplitReveal
          as="h2"
          className="headline text-[clamp(2.5rem,7vw,5rem)] text-foreground"
        >
          White or blue. That&apos;s it.
        </SplitReveal>

        <div
          ref={gridRef}
          className="mt-16 grid gap-10 sm:grid-cols-2 lg:gap-14"
        >
          {product.variants.map((variant) => (
            <article key={variant.id} className="group flex h-full flex-col">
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
                {product.capacity} · {product.iceRetention} ·{" "}
                {product.weight.kg}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={`${product.ctas.preSale.href}?quantity=${quantity}&color=${variant.id}`}
                  onClick={() => setPendingId(variant.id)}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "label-caps h-13 rounded-lg px-7 text-base"
                  )}
                >
                  <SwapLabel
                    idle={`Pre-Order ${variant.name}`}
                    pending="Hold tight"
                    isPending={pendingId === variant.id}
                  />
                </Link>
                <span className="headline text-2xl text-foreground">
                  {product.priceDisplay}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatMoney(getDepositPerUnit())} deposit today
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
