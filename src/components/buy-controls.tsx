"use client";

import Link from "next/link";
import { useState } from "react";
import { formatMoney, product } from "@/data/product";
import { useColor } from "@/components/color-provider";
import { useQuantity } from "@/components/quantity-provider";
import { SwapLabel } from "@/components/swap-label";
import { Button, buttonVariants } from "@/components/ui/button";
import { getPresaleTotals } from "@/lib/presale";
import { cn } from "@/lib/utils";

type BuyControlsProps = {
  variant?: "hero" | "sticky";
};

export function BuyControls({ variant = "hero" }: BuyControlsProps) {
  const { quantity, increment, decrement, setQuantity } = useQuantity();
  const { colorId } = useColor();
  const [pending, setPending] = useState(false);

  // Shipping is chosen at checkout and billed with the balance, so the
  // landing page quotes the deposit against $0 shipping.
  const totals = getPresaleTotals(quantity, 0);
  const depositDisplay = formatMoney(totals.depositDueToday);
  const balanceDisplay = formatMoney(totals.balanceDue);

  const checkoutHref = `${product.ctas.preSale.href}?quantity=${quantity}&color=${colorId}`;

  if (variant === "sticky") {
    return (
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            className="size-9 rounded-lg"
            onClick={decrement}
            aria-label="Decrease quantity"
          >
            −
          </Button>
          <span className="w-6 text-center text-sm font-semibold">
            {quantity}
          </span>
          <Button
            type="button"
            variant="outline"
            className="size-9 rounded-lg"
            onClick={increment}
            aria-label="Increase quantity"
          >
            +
          </Button>
        </div>
        <div className="min-w-0 flex-1">
          <p className="headline truncate text-lg">{depositDisplay}</p>
          <p className="truncate text-xs text-muted-foreground">
            due today · {balanceDisplay} later
          </p>
        </div>
        <Link
          href={checkoutHref}
          onClick={() => setPending(true)}
          className={cn(
            buttonVariants({ size: "lg" }),
            "label-caps h-11 shrink-0 rounded-lg px-5 text-sm"
          )}
        >
          <SwapLabel
            idle={product.ctas.preSale.label}
            pending="Hold tight"
            isPending={pending}
          />
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-9 space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="label-caps text-[11px] tracking-[0.18em] text-muted-foreground">
            Qty
          </span>
          <Button
            type="button"
            variant="outline"
            className="size-11 rounded-lg"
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
              setQuantity(
                Number(event.target.value) || product.checkout.minQuantity
              )
            }
            className="h-11 w-16 rounded-lg border border-input bg-transparent text-center text-base font-semibold text-foreground outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/40"
            aria-label="Quantity"
          />
          <Button
            type="button"
            variant="outline"
            className="size-11 rounded-lg"
            onClick={increment}
            aria-label="Increase quantity"
          >
            +
          </Button>
        </div>
        <div>
          <p className="headline text-3xl">{depositDisplay}</p>
          <p className="text-xs text-muted-foreground">
            deposit due today · {balanceDisplay} before shipping
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link
          href={checkoutHref}
          onClick={() => setPending(true)}
          className={cn(
            buttonVariants({ size: "lg" }),
            "label-caps h-13 rounded-lg px-8 text-base"
          )}
        >
          <SwapLabel
            idle={product.ctas.preSale.label}
            pending="Hold tight"
            isPending={pending}
          />
        </Link>
        <Link
          href={product.ctas.viewSpecs.href}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "label-caps h-13 rounded-lg px-8 text-base"
          )}
        >
          {product.ctas.viewSpecs.label}
        </Link>
      </div>
      <p className="text-xs text-muted-foreground">
        Pre-order {product.checkout.minQuantity}–{product.checkout.maxQuantity}{" "}
        units. {product.presale.allocationNote}, shipping{" "}
        {product.presale.shipWindow}.
      </p>
    </div>
  );
}
