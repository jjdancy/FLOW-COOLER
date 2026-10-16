"use client";

import { ArrowUpRight, Droplet, ShieldCheck, Snowflake } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { product } from "@/data/product";
import { BrandMark } from "@/components/brand-mark";
import { useColor } from "@/components/color-provider";
import { IceRidge } from "@/components/ice-ridge";
import { PresaleLine } from "@/components/presale-note";
import { gsap, ScrollTrigger, SplitText, useGSAP, withMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import styles from "./hero.module.css";

const heroWord = product.brand.split(" ")[0];

export function Hero() {
  const { colorId, setColorId, variants } = useColor();
  const rootRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const word = wordRef.current;
      const loader = loaderRef.current;
      if (!root || !word || !loader) return;

      const mm = withMotion(() => {
        const q = gsap.utils.selector(root);
        const html = document.documentElement;
        const mark = loader.querySelector<SVGSVGElement>("[data-loader-mark]");
        const navMark = document.querySelector<SVGSVGElement>("[data-nav-mark]");
        const navBits = gsap.utils
          .toArray<HTMLElement>("[data-intro-nav]")
          .filter((el) => el.offsetParent !== null);
        const split = SplitText.create(word, { type: "chars", charsClass: "char" });
        word.classList.add("is-split");

        html.style.overflow = "hidden";
        window.scrollTo(0, 0);

        gsap.set(navBits, { autoAlpha: 0, y: -10 });
        gsap.set(split.chars, { yPercent: 105, autoAlpha: 0 });
        gsap.set(q("[data-hero-ridge]"), { yPercent: 35, autoAlpha: 0 });
        gsap.set(q("[data-hero-inner]"), { yPercent: -10, autoAlpha: 0, scale: 0.92 });
        gsap.set(q("[data-hero-foot]"), { y: 18, autoAlpha: 0 });
        if (navMark) gsap.set(navMark, { autoAlpha: 0 });

        const finish = () => {
          html.style.overflow = "";
          gsap.set(loader, { display: "none" });
          ScrollTrigger.refresh();
        };

        // The mark draws in at centre, then flies into the nav logo. Its target
        // is measured when the flight starts, after the display font has loaded.
        const flight = (axis: "x" | "y" | "scale") => () => {
          if (!mark || !navMark) return axis === "scale" ? 1 : 0;
          const a = mark.getBoundingClientRect();
          const b = navMark.getBoundingClientRect();
          if (axis === "scale") return b.width / a.width;
          return axis === "x"
            ? b.left + b.width / 2 - (a.left + a.width / 2)
            : b.top + b.height / 2 - (a.top + a.height / 2);
        };

        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });
        if (mark) {
          tl.fromTo(mark, { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: "back.out(1.6)" }, 0)
            .fromTo(mark.querySelector("path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0.35)
            .to(mark, { x: flight("x"), y: flight("y"), scale: flight("scale"), duration: 1.1, ease: "expo.inOut" }, 1.45)
            .set(mark, { autoAlpha: 0 }, 2.55);
        }
        if (navMark) tl.set(navMark, { autoAlpha: 1 }, 2.55);
        tl.to(loader.firstElementChild, { autoAlpha: 0, duration: 1, ease: "power2.inOut" }, 1.65)
          .to(navBits, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05 }, 2.3)
          .to(split.chars, { yPercent: 0, autoAlpha: 1, duration: 1.2, stagger: 0.08, ease: "expo.out" }, 2)
          .to(q("[data-hero-ridge]"), { yPercent: 0, autoAlpha: 1, duration: 1.4, ease: "expo.out" }, 2.15)
          .to(q("[data-hero-inner]"), { yPercent: 0, autoAlpha: 1, scale: 1, duration: 1.3, ease: "expo.out" }, 2.35)
          .to(q("[data-hero-foot]"), { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1 }, 2.65);

        const scrub = { trigger: root, start: "top top", end: "bottom top", scrub: true };
        gsap.to(word, { yPercent: -22, ease: "none", scrollTrigger: scrub });
        gsap.to(q("[data-hero-stage]"), { yPercent: 14, ease: "none", scrollTrigger: { ...scrub } });

        return () => {
          html.style.overflow = "";
          word.classList.remove("is-split");
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const preorderHref = `${product.ctas.preSale.href}?quantity=${product.checkout.defaultQuantity}&color=${colorId}`;

  return (
    <>
      <section ref={rootRef} id="top" className={cn(styles.hero, "noise")} data-variant={colorId}>
        <div aria-hidden className={styles.glow} />
        <div ref={wordRef} aria-hidden className={cn(styles.word, "grad-silver")}>
          {heroWord}
        </div>
        <div className={styles.ridge} data-hero-ridge>
          <IceRidge />
        </div>

        <div className={styles.stage} data-hero-stage>
          <div data-hero-inner>
            <div aria-hidden className={styles.shadow} />
            <div className={styles.float}>
              {variants.map((item, index) => (
                <Image
                  key={item.id}
                  src={item.image.src}
                  alt={item.image.alt}
                  width={808}
                  height={560}
                  loading="eager"
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes="(max-width: 1023px) 92vw, 700px"
                  aria-hidden={item.id !== colorId}
                  className={cn(
                    styles.cooler,
                    index > 0 && styles.coolerStacked,
                    item.id !== colorId && styles.coolerHidden
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={styles.foot}>
          <div className={styles.trust} data-hero-foot>
            <div className={styles.trustIcons} aria-hidden>
              <span>
                <ShieldCheck className="size-[18px]" />
              </span>
              <span>
                <Droplet className="size-[18px]" />
              </span>
              <span>
                <Snowflake className="size-[18px]" />
              </span>
            </div>
            <div>
              <p className={styles.trustTitle}>{product.trustBadges[0]}</p>
              <p className={styles.trustSub}>{product.trustBadges.slice(1).join(" · ")}</p>
            </div>
          </div>

          <div className={styles.buy} data-hero-foot>
            {product.presale.enabled ? <span className="eyebrow">{product.presale.badge}</span> : null}
            <div className={styles.buyRow}>
              <span className={styles.price}>{product.priceDisplay}</span>
              <div className={styles.swatches} role="group" aria-label="Colour">
                {variants.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={styles.swatch}
                    aria-pressed={item.id === colorId}
                    onClick={() => setColorId(item.id)}
                  >
                    <span style={{ background: item.swatch }} />
                    {item.name}
                  </button>
                ))}
              </div>
              <Link href={preorderHref} className={styles.cta}>
                {product.ctas.preSale.label}
                <ArrowUpRight className="size-[18px]" aria-hidden />
              </Link>
            </div>
            {product.presale.enabled ? <PresaleLine /> : null}
          </div>

          <div className={styles.blurb} data-hero-foot>
            <span className="eyebrow">Product No. {product.model}</span>
            <h1>{product.tagline}</h1>
          </div>
        </div>
      </section>

      <div ref={loaderRef} className={styles.loader} aria-hidden>
        <div className={styles.loaderBg} />
        <BrandMark className={styles.loaderMark} waveClassName={styles.wave} data-loader-mark />
      </div>
    </>
  );
}
