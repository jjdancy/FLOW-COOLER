"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Runs `build` only when the visitor has not asked for reduced motion, and
 * returns the matchMedia context so callers can hand it back to useGSAP for
 * cleanup. Under reduced motion nothing animates and markup stays as authored.
 */
export function withMotion(build: () => void) {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", build);
  return mm;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
