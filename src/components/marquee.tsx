"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, withMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: readonly string[];
  className?: string;
};

/**
 * Kinetic band. Runs at a base speed and takes its direction and extra pace
 * from scroll velocity, so scrolling drags the band with you.
 */
export function Marquee({ items, className }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Rendered twice so the -50% wrap is seamless.
  const track = [...items, ...items];

  useGSAP(
    () => {
      const el = trackRef.current;
      if (!el) return;

      const mm = withMotion(() => {
        const loop = gsap.to(el, {
          xPercent: -50,
          duration: 26,
          ease: "none",
          repeat: -1,
        });

        const trigger = ScrollTrigger.create({
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(
              1,
              5,
              1 + Math.abs(self.getVelocity()) / 700
            );
            loop.timeScale(self.direction * boost);
          },
        });

        return () => {
          trigger.kill();
          loop.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden border-y border-border bg-background py-6",
        className
      )}
    >
      <div ref={trackRef} className="flex w-max items-center gap-10" aria-hidden>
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
