import { CalendarClock } from "lucide-react";
import { preorder, preorderTerms } from "@/data/product";
import { cn } from "@/lib/utils";

/**
 * Pre-order disclosure, in the three shapes the site needs.
 *
 * Every variant renders nothing when pre-orders are switched off, so callers
 * can drop it in without guarding on `preorder.enabled` themselves.
 *
 * - `badge` — pill for the hero and product imagery
 * - `line`  — one-line ship estimate to sit under a price or buy button
 * - `panel` — full disclosure with terms, for checkout and confirmation
 */
export function PreorderNotice({
  variant = "line",
  className,
}: {
  variant?: "badge" | "line" | "panel";
  className?: string;
}) {
  if (!preorder.enabled) return null;

  if (variant === "badge") {
    return (
      <span
        className={cn(
          "label-caps inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1.5 text-[10px] tracking-[0.22em] text-brand",
          className
        )}
      >
        {preorder.badge}
      </span>
    );
  }

  if (variant === "line") {
    return (
      <p
        className={cn(
          "flex items-center gap-2 text-xs text-muted-foreground",
          className
        )}
      >
        <CalendarClock className="size-3.5 shrink-0 text-brand" aria-hidden />
        {preorder.shipNote}
      </p>
    );
  }

  return (
    <div
      className={cn(
        "rounded-lg border border-brand/30 bg-brand/5 p-5",
        className
      )}
    >
      <p className="label-caps flex items-center gap-2 text-[11px] tracking-[0.22em] text-brand">
        <CalendarClock className="size-4 shrink-0" aria-hidden />
        {preorder.badge}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-foreground">
        {preorder.summary}
      </p>
      <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted-foreground">
        {preorderTerms().map((term) => (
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
