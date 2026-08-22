"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, withMotion } from "@/lib/gsap";

type SplitRevealProps = {
  children: string;
  className?: string;
  /** Element to render. Defaults to a paragraph. */
  as?: "p" | "h2";
  /** Seconds between each word entering. */
  stagger?: number;
  delay?: number;
};

/**
 * Masked word-by-word rise, the reference site's signature text treatment.
 * SplitText runs on the client only; the plain string is what renders on the
 * server, so the copy is present for crawlers and with JS disabled.
 */
export function SplitReveal({
  children,
  className,
  as = "p",
  stagger = 0.028,
  delay = 0,
}: SplitRevealProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const isHeading = as === "h2";
  const activeRef = isHeading ? headingRef : paragraphRef;

  useGSAP(
    () => {
      const target = activeRef.current;
      if (!target) return;

      const mm = withMotion(() => {
        const split = new SplitText(target, {
          type: "lines,words",
          linesClass: "overflow-hidden py-[0.06em]",
        });

        gsap.from(split.words, {
          yPercent: 115,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          delay,
          scrollTrigger: { trigger: target, start: "top 82%", once: true },
        });

        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: activeRef, dependencies: [children, stagger, delay] }
  );

  if (isHeading) {
    return (
      <h2 ref={headingRef} className={className}>
        {children}
      </h2>
    );
  }

  return (
    <p ref={paragraphRef} className={className}>
      {children}
    </p>
  );
}
