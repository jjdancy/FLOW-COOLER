"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { formatMoney, product } from "@/data/product";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { getDepositPerUnit } from "@/lib/presale";
import { cn } from "@/lib/utils";
import styles from "./colorways.module.css";

const [left, right] = product.variants;
const headline = `${product.variants.map((item) => item.name).join(" or ")}.`;
const meta = `${product.capacity} · ${product.iceRetention} · ${product.weight.kg}`;
const deposit = formatMoney(getDepositPerUnit());

export function Colorways() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current;
        const q = gsap.utils.selector(rootRef);
        const [word] = q("[data-cw-word]");
        if (!root || !word) return;
        const split = SplitText.create(word, { type: "chars", charsClass: "char" });
        word.classList.add("is-split");

        // The panel scales up into place, then pins while the pair tilts in,
        // the headline rises behind them and both pre-order cards slide in.
        gsap.fromTo(
          q("[data-cw-panel]"),
          { scale: 0.9 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true } }
        );
        gsap
          .timeline({ scrollTrigger: { trigger: root, start: "top top", end: "+=140%", pin: true, scrub: 0.6 } })
          .fromTo(
            q("[data-cw-left]"),
            { xPercent: -22, yPercent: 38, rotation: 0, autoAlpha: 0 },
            { xPercent: 0, yPercent: 0, rotation: -11, autoAlpha: 1, duration: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            q("[data-cw-right]"),
            { xPercent: 22, yPercent: 38, rotation: 0, autoAlpha: 0 },
            { xPercent: 0, yPercent: 0, rotation: 11, autoAlpha: 1, duration: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            split.chars,
            { yPercent: 100, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 0.7, stagger: 0.035, ease: "power3.out" },
            0.35
          )
          .fromTo(q("[data-cw-card='0']"), { x: -60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5 }, 1)
          .fromTo(q("[data-cw-card='1']"), { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5 }, 1.15)
          .to({}, { duration: 0.35 });

        return () => {
          word.classList.remove("is-split");
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} id="colorways" className={styles.section}>
      <div className={cn(styles.panel, "noise")} data-cw-panel>
        <div className={styles.head}>
          <span className="eyebrow">Colorways</span>
          <p className={styles.tag} aria-hidden>
            That&apos;s it.
          </p>
        </div>

        <h2 className={cn(styles.word, "grad-silver")} aria-label={`${headline} That's it.`} data-cw-word>
          {headline}
        </h2>

        <div className={styles.pair}>
          <Image
            src={left.image.src}
            alt={left.image.alt}
            width={808}
            height={560}
            sizes="(max-width: 899px) 46vw, 430px"
            className={cn(styles.cooler, styles.coolerLeft)}
            data-cw-left
          />
          <Image
            src={right.image.src}
            alt={right.image.alt}
            width={808}
            height={560}
            sizes="(max-width: 899px) 46vw, 430px"
            className={cn(styles.cooler, styles.coolerRight)}
            data-cw-right
          />
        </div>

        {product.variants.map((item, index) => (
          <div
            key={item.id}
            className={cn(styles.card, index === 0 ? styles.cardLeft : styles.cardRight, "glass")}
            data-cw-card={index}
          >
            <div className={styles.thumb}>
              <Image src={item.image.src} alt="" width={808} height={560} sizes="180px" />
            </div>
            <div>
              <h3 className={styles.name}>{item.name}</h3>
              <p className={styles.meta}>
                {meta}
                {product.presale.enabled ? (
                  <>
                    <br />
                    {deposit} deposit today · ships {product.presale.shipWindow}
                  </>
                ) : null}
              </p>
              <div className={styles.buy}>
                <span className={styles.price}>{product.priceDisplay}</span>
                <Link
                  href={`${product.ctas.preSale.href}?quantity=${product.checkout.defaultQuantity}&color=${item.id}`}
                  className={styles.cta}
                >
                  {product.ctas.preSale.label} {item.name}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
