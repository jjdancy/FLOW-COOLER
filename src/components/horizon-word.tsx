"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, withMotion } from "@/lib/gsap";

/** A display word that rises out from behind the footer horizon as you reach the bottom. */
export function HorizonWord({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = withMotion(() => {
        gsap.fromTo(
          ref.current,
          { yPercent: 65 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: ref.current?.parentElement, start: "top bottom", end: "bottom bottom", scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <p ref={ref} aria-hidden className={className}>
      {children}
    </p>
  );
}
