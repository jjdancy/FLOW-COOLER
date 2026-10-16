"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { product } from "@/data/product";
import { FrostFlakes } from "@/components/frost-flakes";
import { gsap, ScrollTrigger, SplitText, useGSAP, withMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import styles from "./features.module.css";

// Short tab labels and spec lines, paired by index with product.featureCallouts.
const tabs = [
  { label: "Dual speakers", spec: "Built-in dual speakers + control panel" },
  { label: "Multi-day insulation", spec: `${product.iceRetention} · ${product.materials.inner} inner` },
  { label: "Waterproof shell", spec: `${product.materials.outer} · Waterproof` },
  { label: "T-latches & carry", spec: "Rubber T-latches · Molded handles" },
  { label: "Two finishes", spec: product.colors.join(" · ") },
].map((tab, index) => ({ ...tab, ...product.featureCallouts[index] }));

const [blue, white] = [product.variants[1], product.variants[0]];

export function Features() {
  const rootRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  // Set while the section is pinned: tab clicks then scroll to that step.
  const jumpRef = useRef<((index: number) => void) | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!jumpRef.current) barRef.current?.style.setProperty("--p", String((active + 1) / tabs.length));
  }, [active]);

  useGSAP(
    () => {
      const mm = withMotion(() => {
        const [title] = gsap.utils.selector(rootRef)("[data-ft-title]");
        const split = SplitText.create(title, { type: "words", mask: "words" });
        gsap.from(split.words, {
          yPercent: 115,
          duration: 1.1,
          stagger: 0.06,
          ease: "expo.out",
          scrollTrigger: { trigger: title, start: "top 86%", once: true },
        });
        return () => split.revert();
      });

      // Desktop: pin the section and let scroll progress pick the active tab.
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          onUpdate: (self) => {
            setActive(Math.min(tabs.length - 1, Math.floor(self.progress * tabs.length)));
            barRef.current?.style.setProperty("--p", String(Math.max(0.04, self.progress)));
          },
        });
        jumpRef.current = (index) =>
          window.scrollTo({
            top: st.start + (st.end - st.start) * ((index + 0.5) / tabs.length),
            behavior: "smooth",
          });
        return () => {
          jumpRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const select = (index: number) => (jumpRef.current ? jumpRef.current(index) : setActive(index));

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    document.getElementById(`ft-tab-${next}`)?.focus();
    select(next);
  };

  return (
    <section ref={rootRef} id="features" className={styles.section}>
      <div className={styles.pin}>
        <div className={styles.grid}>
          <div>
            <h2 className={styles.title} data-ft-title>
              <span>Inside the</span>
              <span className={styles.dim}>{product.model}</span>
            </h2>
            <span className={cn("eyebrow", styles.label)}>Features</span>
            <div role="tablist" aria-label="Features" className={styles.list}>
              {tabs.map((tab, index) => (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  id={`ft-tab-${index}`}
                  aria-controls={`ft-panel-${index}`}
                  aria-selected={index === active}
                  tabIndex={index === active ? 0 : -1}
                  className={styles.tab}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onTabKey(event, index)}
                >
                  <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
                  {tab.label}
                </button>
              ))}
            </div>
            <div className={styles.progress} aria-hidden>
              <span ref={barRef} />
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.stage} data-active={active}>
              <div className={styles.glow} aria-hidden />
              <div className={cn(styles.glow, styles.glowIce)} aria-hidden />
              <Image
                src={blue.image.src}
                alt={blue.image.alt}
                width={808}
                height={560}
                sizes="(max-width: 899px) 92vw, 760px"
                className={styles.img}
              />
              <Image
                src={white.image.src}
                alt=""
                width={808}
                height={560}
                sizes="(max-width: 899px) 92vw, 760px"
                className={cn(styles.img, styles.imgSwap)}
                aria-hidden
              />

              <div className={cn(styles.fx, styles.fxSound)} aria-hidden>
                <span className={styles.ring} style={{ left: "28.8%", top: "52.7%" }}>
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.ring} style={{ left: "70.5%", top: "52.5%" }}>
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className={cn(styles.fx, styles.fxFrost)} aria-hidden>
                <div className={cn(styles.tint, styles.maskCooler)} />
                <FrostFlakes seed={9} count={18} />
              </div>
              <div className={cn(styles.fx, styles.fxSheen)} aria-hidden>
                <div className={cn(styles.band, styles.maskCooler)} />
              </div>
              <div className={cn(styles.fx, styles.fxLatch)} aria-hidden>
                <span className={styles.latch} style={{ left: "25.4%", top: "24%" }} />
                <span className={styles.latch} style={{ left: "74.9%", top: "24%" }} />
              </div>
            </div>

            <div className={cn(styles.card, "glass")}>
              <div className={styles.panels}>
                {tabs.map((tab, index) => (
                  <div
                    key={tab.label}
                    role="tabpanel"
                    id={`ft-panel-${index}`}
                    aria-labelledby={`ft-tab-${index}`}
                    className={cn(styles.panel, index === active && styles.panelActive)}
                  >
                    <h3>{tab.title}</h3>
                    <div className={styles.spec}>{tab.spec}</div>
                    <p>{tab.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
