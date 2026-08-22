"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, withMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * Scroll-triggered rise. Uses gsap.from so the authored markup stays visible —
 * without JS (or under reduced motion) the content simply renders in place.
 */
export function FadeIn({ children, className, delayMs = 0 }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = withMotion(() => {
        gsap.from(ref.current, {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: delayMs / 1000,
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [delayMs] }
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
