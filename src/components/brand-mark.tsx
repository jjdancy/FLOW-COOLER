import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  /** Class for the waveform path, which carries pathLength=1 so it can be drawn in. */
  waveClassName?: string;
} & React.SVGProps<SVGSVGElement>;

/** The O from the FLOW COOLER logo: a blue ring around a sound wave. */
export function BrandMark({ className, waveClassName, ...props }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn(className)} {...props}>
      <circle cx="32" cy="32" r="27" fill="#0a0d13" stroke="#3b82f6" strokeWidth="6" />
      <path
        className={waveClassName}
        pathLength={1}
        d="M11 32h9l3-7 4 15 4-22 4 22 3-12 3 4h12"
        fill="none"
        stroke="#e7eef6"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
