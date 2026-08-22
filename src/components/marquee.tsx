import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: readonly string[];
  className?: string;
};

/** Kinetic band of repeating uppercase text, Bucks-style. */
export function Marquee({ items, className }: MarqueeProps) {
  // Rendered twice so the -50% translate loops seamlessly.
  const track = [...items, ...items];

  return (
    <div
      className={cn(
        "border-y border-border bg-background py-6 overflow-hidden",
        className
      )}
    >
      <div
        className="animate-marquee flex w-max items-center gap-10"
        aria-hidden
      >
        {track.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-10">
            <span className="headline text-2xl whitespace-nowrap text-foreground/85 sm:text-3xl">
              {item}
            </span>
            <span className="size-1.5 shrink-0 rounded-full bg-brand" />
          </div>
        ))}
      </div>
      <span className="sr-only">{items.join(". ")}.</span>
    </div>
  );
}
