"use client";

import { AudioWaveform, Droplet, Package, Snowflake } from "lucide-react";
import Image from "next/image";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import { product } from "@/data/product";
import { FrostFlakes } from "@/components/frost-flakes";
import { gsap, SplitText, useGSAP, withMotion } from "@/lib/gsap";
import { seeded } from "@/lib/random";
import { cn } from "@/lib/utils";
import styles from "./why.module.css";

type BenefitIcon = (typeof product.benefits)[number]["icon"];
const benefit = (icon: BenefitIcon) => product.benefits.find((item) => item.icon === icon)!;

const rand = seeded(7);
const BARS = Array.from({ length: 26 }, () => ({
  "--lo": (0.08 + rand() * 0.25).toFixed(2),
  "--hi": (0.5 + rand() * 0.5).toFixed(2),
  "--d": `${(0.55 + rand() * 0.8).toFixed(2)}s`,
  "--dl": `${(-rand() * 1.5).toFixed(2)}s`,
})) as CSSProperties[];
const DROPS = Array.from({ length: 22 }, () => ({
  left: `${(rand() * 110).toFixed(1)}%`,
  animationDuration: `${(0.7 + rand() * 0.6).toFixed(2)}s`,
  animationDelay: `${(-rand() * 2).toFixed(2)}s`,
}));

function countUp(el: HTMLElement) {
  const end = parseFloat(el.dataset.count ?? "0");
  const decimals = Number(el.dataset.decimals ?? 0);
  const suffix = el.dataset.suffix ?? "";
  const counter = { v: 0 };
  el.textContent = (0).toFixed(decimals) + suffix;
  gsap.to(counter, {
    v: end,
    duration: 1.6,
    delay: 0.3,
    ease: "power2.out",
    onUpdate: () => {
      el.textContent = counter.v.toFixed(decimals) + suffix;
    },
  });
}

function spotlight(event: PointerEvent<HTMLElement>) {
  const tile = event.currentTarget;
  const rect = tile.getBoundingClientRect();
  tile.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  tile.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function Why() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = withMotion(() => {
        const q = gsap.utils.selector(rootRef);
        const [title] = q("[data-why-title]");
        const [lede] = q("[data-why-lede]");
        const [bento] = q("[data-bento]");

        const titleSplit = SplitText.create(title, { type: "words", mask: "words" });
        gsap.from(titleSplit.words, {
          yPercent: 115,
          duration: 1.1,
          stagger: 0.06,
          ease: "expo.out",
          scrollTrigger: { trigger: title, start: "top 86%", once: true },
        });

        // The manifesto lights up word by word as it scrolls through.
        const ledeSplit = SplitText.create(lede, { type: "words" });
        gsap.fromTo(
          ledeSplit.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: lede, start: "top 88%", end: "bottom 55%", scrub: true },
          }
        );

        // Tiles rise and unmask in sequence; the stats count up as they land.
        gsap.fromTo(
          q("[data-tile]"),
          { y: 70, autoAlpha: 0, clipPath: "inset(14% 0% 0% 0% round 26px)" },
          {
            y: 0,
            autoAlpha: 1,
            clipPath: "inset(0% 0% 0% 0% round 26px)",
            duration: 1.1,
            stagger: 0.12,
            ease: "expo.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: bento,
              start: "top 82%",
              once: true,
              onEnter: () => q("[data-count]").forEach((el) => countUp(el as HTMLElement)),
            },
          }
        );
        gsap.fromTo(
          q("[data-tile-cooler]"),
          { yPercent: 10 },
          { yPercent: -8, ease: "none", scrollTrigger: { trigger: bento, start: "top bottom", end: "bottom top", scrub: true } }
        );

        return () => {
          titleSplit.revert();
          ledeSplit.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const ice = benefit("snowflake");
  const sound = benefit("speaker");
  const shell = benefit("shield");
  const pack = benefit("pack");

  return (
    <section ref={rootRef} id="benefits" className={styles.why}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <span className="eyebrow">
              {product.brand} · {product.manufacturer} · {product.certificate}
            </span>
            <h2 className={styles.title} data-why-title>
              <span className={styles.dim}>Why</span> {product.brand}
            </h2>
          </div>
          <p className={styles.lede} data-why-lede>
            {product.manifesto}
          </p>
        </div>

        <div className={styles.bento} data-bento>
          <article className={cn(styles.tile, styles.ice)} data-tile onPointerMove={spotlight}>
            <FrostFlakes seed={3} className={styles.flakes} />
            <div className={styles.top}>
              <span className={styles.icon}>
                <Snowflake className="size-[18px]" aria-hidden />
              </span>
              <span className={styles.kicker}>Insulation</span>
            </div>
            <div className={styles.stat}>
              <span className={cn(styles.num, styles.gradIce)} data-count="5" data-decimals="1">
                5.0
              </span>
              <span className={styles.unit}>days of ice</span>
            </div>
            <div className={styles.copy}>
              <h3>{ice.title}</h3>
              <p>{ice.description}</p>
            </div>
            <Image
              src={product.variants[0].image.src}
              alt=""
              width={808}
              height={560}
              sizes="(max-width: 899px) 92vw, 460px"
              className={styles.cooler}
              data-tile-cooler
            />
          </article>

          <article className={cn(styles.tile, styles.sound)} data-tile onPointerMove={spotlight}>
            <div className={styles.body}>
              <div className={styles.top}>
                <span className={styles.icon}>
                  <AudioWaveform className="size-[18px]" aria-hidden />
                </span>
                <span className={styles.kicker}>Audio</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.num}>2</span>
                <span className={styles.unit}>front speakers + control panel</span>
              </div>
              <div className={styles.copy}>
                <h3>{sound.title}</h3>
                <p>{sound.description}</p>
              </div>
            </div>
            <div className={styles.eq} aria-hidden>
              {BARS.map((style, index) => (
                <i key={index} className={styles.bar} style={style} />
              ))}
            </div>
          </article>

          <article className={cn(styles.tile, styles.shell)} data-tile onPointerMove={spotlight}>
            <div className={styles.rain} aria-hidden>
              {DROPS.map((style, index) => (
                <i key={index} className={styles.drop} style={style} />
              ))}
            </div>
            <div className={styles.top}>
              <span className={styles.icon}>
                <Droplet className="size-[18px]" aria-hidden />
              </span>
              <span className={styles.kicker}>Shell</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statWord}>Waterproof</span>
              <span className={styles.unit}>Food-grade LLDPE</span>
            </div>
            <div className={styles.copy}>
              <h3>{shell.title}</h3>
              <p>{shell.description}</p>
            </div>
          </article>

          <article className={cn(styles.tile, styles.pack)} data-tile onPointerMove={spotlight}>
            <Image
              src={product.variants[1].image.src}
              alt=""
              width={808}
              height={560}
              sizes="(max-width: 899px) 60vw, 240px"
              className={styles.cooler}
              data-tile-cooler
            />
            <div className={styles.top}>
              <span className={styles.icon}>
                <Package className="size-[18px]" aria-hidden />
              </span>
              <span className={styles.kicker}>Capacity</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.num} data-count="35" data-suffix="L">
                {product.capacity}
              </span>
              <span className={styles.unit}>{product.weight.kg}</span>
            </div>
            <div className={styles.copy}>
              <h3>{pack.title}</h3>
              <p>{pack.description}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
