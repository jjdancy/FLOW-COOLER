import { cn } from "@/lib/utils";

type SwapLabelProps = {
  idle: string;
  pending: string;
  isPending: boolean;
  className?: string;
};

/** Vertically slides between two labels while reserving the wider label's width. */
export function SwapLabel({
  idle,
  pending,
  isPending,
  className,
}: SwapLabelProps) {
  const widest = idle.length >= pending.length ? idle : pending;

  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center leading-none",
        className
      )}
    >
      <span className="sr-only">{isPending ? pending : idle}</span>
      <span aria-hidden className="invisible whitespace-pre">
        {widest}
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center whitespace-pre transition-all duration-300 ease-out",
          isPending ? "-translate-y-2 opacity-0" : "translate-y-0 opacity-100"
        )}
      >
        {idle}
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center whitespace-pre transition-all duration-300 ease-out",
          isPending ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        )}
      >
        {pending}
      </span>
    </span>
  );
}
