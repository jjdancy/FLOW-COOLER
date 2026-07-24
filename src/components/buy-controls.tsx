"use client";

import Link from "next/link";
import { product } from "@/data/product";
import { useColor } from "@/components/color-provider";
import { useQuantity } from "@/components/quantity-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BuyControlsProps = {
  variant?: "hero" | "sticky";
};

export function BuyControls({ variant = "hero" }: BuyControlsProps) {
  const { quantity, increment, decrement, setQuantity, subtotalDisplay } =
    useQuantity();
  const { colorId } = useColor();

  const checkoutHref = `${product.ctas.buyNow.href}?quantity=${quantity}&color=${colorId}`;

  if (variant === "sticky") {
    return (
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            className="size-9 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            onClick={decrement}
            aria-label="Decrease quantity"
          >
            −
          </Button>
          <span className="w-6 text-center text-sm font-semibold text-white">
            {quantity}
          </span>
          <Button
            type="button"
            variant="outline"
            className="size-9 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            onClick={increment}
            aria-label="Increase quantity"
          >
            +
          </Button>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">
            {subtotalDisplay}
          </p>
          <p className="text-xs text-white/60">
            {quantity} × {product.priceDisplay}
          </p>
        </div>
        <Link
          href={checkoutHref}
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 shrink-0 rounded-md bg-brand px-5 text-sm font-semibold text-white hover:bg-brand/90"
          )}
        >
          {product.ctas.buyNow.label}
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-white/60">Qty</span>
          <Button
            type="button"
            variant="outline"
            className="size-11 border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
            onClick={decrement}
            aria-label="Decrease quantity"
          >
            −
          </Button>
          <input
            type="number"
            min={product.checkout.minQuantity}
            max={product.checkout.maxQuantity}
            value={quantity}
            onChange={(event) =>
              setQuantity(Number(event.target.value) || product.checkout.minQuantity)
            }
            className="h-11 w-16 rounded-md border border-white/25 bg-transparent text-center text-base font-semibold text-white outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/40"
            aria-label="Quantity"
          />
          <Button
            type="button"
            variant="outline"
            className="size-11 border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
            onClick={increment}
            aria-label="Increase quantity"
          >
            +
          </Button>
        </div>
        <p className="font-display text-2xl tracking-tight text-white">
          {subtotalDisplay}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link
          href={checkoutHref}
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-12 rounded-md bg-brand px-7 text-base font-semibold text-white hover:bg-brand/90"
          )}
        >
          {product.ctas.buyNow.label}
        </Link>
        <Link
          href={product.ctas.viewSpecs.href}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-12 rounded-md border-white/25 bg-transparent px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
          )}
        >
          {product.ctas.viewSpecs.label}
        </Link>
      </div>
      <p className="text-xs text-white/45">
        Order {product.checkout.minQuantity}–
        {product.checkout.maxQuantity} units. You can adjust quantity again in
        Stripe Checkout.
      </p>
    </div>
  );
}
