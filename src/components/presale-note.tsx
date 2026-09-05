import { formatMoney, product } from "@/data/product";
import { getDepositPerUnit } from "@/lib/presale";
import { cn } from "@/lib/utils";

/** Shorthand used under CTAs: what's due today and when the unit ships. */
export function PresaleLine({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>
      {formatMoney(getDepositPerUnit())} deposit per unit today · balance before
      shipping · ships {product.presale.shipWindow}
    </p>
  );
}

export function PresaleBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "label-caps inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-[10px] tracking-[0.18em] text-brand",
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-brand" aria-hidden />
      {product.presale.badge} · {product.presale.shipWindow}
    </span>
  );
}

/** Full terms panel for the checkout and confirmation pages. */
export function PresaleTerms({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground",
        className
      )}
    >
      <p className="font-semibold text-foreground">How the pre-sale works</p>
      <ul className="mt-3 space-y-2">
        {product.presale.terms.map((term) => (
          <li key={term} className="flex gap-2">
            <span aria-hidden className="text-brand">
              •
            </span>
            <span>{term}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
