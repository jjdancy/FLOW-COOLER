"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { product } from "@/data/product";
import { BrandMark } from "@/components/brand-mark";
import { useColor } from "@/components/color-provider";
import { cn } from "@/lib/utils";
import styles from "./navbar.module.css";

const primaryLinks = [
  { href: "#benefits", label: "Benefits" },
  { href: "#colorways", label: "Colorways" },
  { href: "#use-cases", label: "Outdoors" },
];

const secondaryLinks = [
  { href: "#specs", label: "Specs" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Homepage nav. Elements tagged `data-intro-nav` and the `data-nav-mark` logo
 * are picked up by the hero intro, which flies the loader mark into place.
 */
export function Navbar() {
  const { colorId } = useColor();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const preorderHref = `${product.ctas.preSale.href}?quantity=${product.checkout.defaultQuantity}&color=${colorId}`;
  const close = () => setOpen(false);

  return (
    <header className={cn(styles.nav, (solid || open) && styles.solid)}>
      <div className={styles.inner}>
        <nav aria-label="Primary" className={cn(styles.links, styles.left)}>
          {primaryLinks.map((link) => (
            <a key={link.href} href={link.href} data-intro-nav>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={styles.menuBtn}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          data-intro-nav
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>

        <a href="#top" className={styles.logo} aria-label={`${product.brand}, back to top`} onClick={close}>
          <BrandMark className={styles.mark} data-nav-mark />
          <span className={cn("wordmark", styles.word)} aria-hidden data-intro-nav>
            {product.brand}
          </span>
        </a>

        <div className={styles.right}>
          <nav aria-label="Secondary" className={styles.links}>
            {secondaryLinks.map((link) => (
              <a key={link.href} href={link.href} data-intro-nav>
                {link.label}
              </a>
            ))}
          </nav>
          <Link href={preorderHref} className={styles.pill} data-intro-nav>
            {product.ctas.preSale.label}
          </Link>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className={styles.mobile}>
          {[...primaryLinks, ...secondaryLinks].map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <Link href={preorderHref} className={cn(styles.pill, styles.pillWide)} onClick={close}>
            {product.ctas.preSale.label} · {product.priceDisplay}
          </Link>
        </div>
      ) : null}
    </header>
  );
}
