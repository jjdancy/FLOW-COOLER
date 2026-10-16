"use client";

import {
  Crosshair,
  Flame,
  LayoutGrid,
  Leaf,
  Mountain,
  Route,
  Tent,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { Fragment, useRef, type CSSProperties } from "react";
import { product } from "@/data/product";
import { gsap, ScrollTrigger, SplitText, useGSAP, withMotion } from "@/lib/gsap";
import styles from "./use-cases.module.css";

type UseCase = (typeof product.useCases)[number];
type PhotoCase = Extract<UseCase, { image: string }>;

const icons: Record<string, LucideIcon> = {
  Sports: Trophy,
  BBQ: Flame,
  "Picnic & garden": Leaf,
  Camping: Tent,
  Travel: Route,
  Hunting: Crosshair,
  "Hiking staging": Mountain,
  Multifunction: LayoutGrid,
};

const tints = ["59,130,246", "99,102,241", "125,211,252"];

const photoCases = product.useCases.filter((item): item is PhotoCase => "image" in item);
const otherCases = product.useCases.filter((item) => !("image" in item));

function UseCaseIcon({ title }: { title: string }) {
  const Icon = icons[title] ?? LayoutGrid;
  return <Icon className="size-[18px]" aria-hidden />;
}

export function UseCases() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = withMotion(() => {
        const q = gsap.utils.selector(rootRef);
        const [title] = q("[data-uc-title]");
        const split = SplitText.create(title, { type: "words", mask: "words" });
        gsap.from(split.words, {
          yPercent: 115,
          duration: 1.1,
          stagger: 0.06,
          ease: "expo.out",
          scrollTrigger: { trigger: title, start: "top 86%", once: true },
        });

        // Each card slides up over the last; the one underneath shrinks and dims,
        // and each photo eases out of a zoom as its card arrives.
        const cards = q("[data-uc-card]") as HTMLElement[];
        const marks = q("[data-uc-mark]");
        cards.forEach((card, i) => {
          gsap.fromTo(
            card.querySelector("img"),
            { scale: 1.2 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: marks[i], start: "top bottom", end: "top 25%", scrub: true } }
          );
          const next = cards[i + 1];
          if (!next) return;
          gsap.fromTo(
            card,
            { scale: 1, filter: "brightness(1)" },
            {
              scale: 0.9,
              filter: "brightness(0.45)",
              ease: "none",
              scrollTrigger: {
                trigger: marks[i + 1],
                start: "top bottom",
                end: () => `top ${parseFloat(getComputedStyle(next).top)}px`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // Marquee drifts left; scrolling speeds it up and scrolling up reverses it.
        const loop = gsap.to(q("[data-uc-track]"), { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
        loop.totalTime(320); // start deep in the loop so reversing never hits time 0
        ScrollTrigger.create({
          trigger: q("[data-uc-marquee]")[0],
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const dir = self.direction;
            const boost = 1 + Math.min(4, Math.abs(self.getVelocity()) / 500);
            gsap.to(loop, {
              timeScale: dir * boost,
              duration: 0.2,
              overwrite: true,
              onComplete: () => {
                gsap.to(loop, { timeScale: dir, duration: 0.9 });
              },
            });
          },
        });

        gsap.from(q("[data-uc-also] li"), {
          y: 30,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: q("[data-uc-also]")[0], start: "top 90%", once: true },
        });

        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const marqueeGroup = (hidden: boolean) => (
    <div className={styles.group} aria-hidden={hidden || undefined}>
      {otherCases.map((item) => (
        <Fragment key={item.title}>
          <span>{item.title}</span>
          <i />
        </Fragment>
      ))}
    </div>
  );

  return (
    <section ref={rootRef} id="use-cases" className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <span className="eyebrow">Outdoors</span>
          <h2 className={styles.title} data-uc-title>
            <span>Made for the days</span>
            <span className={styles.dim}>you actually live</span>
          </h2>
        </div>

        <div className={styles.stack}>
          {photoCases.map((item, i) => (
            <Fragment key={item.title}>
              <div className={styles.mark} aria-hidden data-uc-mark />
              <article
                className={styles.card}
                style={{ "--i": i, "--tint": tints[i % tints.length] } as CSSProperties}
                data-uc-card
              >
                <div className={styles.media}>
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 899px) 92vw, 620px" />
                </div>
                <div className={styles.body}>
                  <div className={styles.meta}>
                    <span className={styles.num}>
                      {String(i + 1).padStart(2, "0")} / {String(photoCases.length).padStart(2, "0")}
                    </span>
                    <span className={styles.icon}>
                      <UseCaseIcon title={item.title} />
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                </div>
              </article>
            </Fragment>
          ))}
        </div>
      </div>

      <div className={styles.marquee} aria-hidden data-uc-marquee>
        <div className={styles.track} data-uc-track>
          {marqueeGroup(false)}
          {marqueeGroup(true)}
        </div>
      </div>

      <div className={styles.wrap}>
        <span className="eyebrow">Also for</span>
        <ul className={styles.also} data-uc-also>
          {otherCases.map((item) => (
            <li key={item.title}>
              <span className={styles.icon}>
                <UseCaseIcon title={item.title} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
