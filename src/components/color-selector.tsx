"use client";

import { useColorOptional } from "@/components/color-provider";
import { product, type ColorId, type ProductVariant } from "@/data/product";
import { cn } from "@/lib/utils";

type ColorSelectorProps = {
  className?: string;
  theme?: "dark" | "light";
  /** Controlled selected color id. Falls back to ColorProvider context, then the first variant. */
  value?: ColorId;
  /** Called when a swatch is clicked. Falls back to ColorProvider context's setter. */
  onChange?: (colorId: ColorId) => void;
  /** Override the list of variants to render. Defaults to ColorProvider context, then all product variants. */
  variants?: readonly ProductVariant[];
};

/**
 * Reusable Nike-style color swatch selector. Works two ways:
 * - Uncontrolled: place inside a `ColorProvider` and it reads/writes the shared selection.
 * - Controlled: pass `value` + `onChange` (+ optionally `variants`) to use it standalone,
 *   e.g. on the checkout page where there is no `ColorProvider`.
 */
export function ColorSelector({
  className,
  theme = "dark",
  value,
  onChange,
  variants: variantsProp,
}: ColorSelectorProps) {
  const context = useColorOptional();

  const variants = variantsProp ?? context?.variants ?? product.variants;
  const colorId = value ?? context?.colorId ?? variants[0]?.id;
  const setColorId = onChange ?? context?.setColorId;
  const activeVariant =
    variants.find((item) => item.id === colorId) ?? variants[0];

  if (!activeVariant) return null;

  return (
    <div className={cn("space-y-2.5", className)}>
      <p
        className={cn(
          "text-sm font-medium",
          theme === "dark" ? "text-white/70" : "text-muted-foreground"
        )}
      >
        Color:{" "}
        <span
          className={cn(
            "font-semibold",
            theme === "dark" ? "text-white" : "text-foreground"
          )}
        >
          {activeVariant.name}
        </span>
      </p>
      <div
        className="flex items-center gap-3"
        role="radiogroup"
        aria-label="Color"
      >
        {variants.map((item) => {
          const isActive = item.id === colorId;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={item.name}
              onClick={() => setColorId?.(item.id)}
              className={cn(
                "group relative flex size-11 shrink-0 items-center justify-center rounded-full transition sm:size-10",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                theme === "dark"
                  ? "focus-visible:ring-offset-slate-950"
                  : "focus-visible:ring-offset-white"
              )}
            >
              <span
                className={cn(
                  "absolute inset-0 rounded-full ring-1 transition",
                  isActive
                    ? "ring-2 ring-brand ring-offset-2"
                    : theme === "dark"
                      ? "ring-white/20 ring-offset-0 group-hover:ring-white/40"
                      : "ring-slate-200 ring-offset-0 group-hover:ring-slate-300",
                  isActive && theme === "dark" && "ring-offset-slate-950",
                  isActive && theme === "light" && "ring-offset-white"
                )}
              />
              <span
                className="size-7 rounded-full border border-black/10 shadow-inner sm:size-6"
                style={{ backgroundColor: item.swatch }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
