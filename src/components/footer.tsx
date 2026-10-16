import Link from "next/link";
import { formatMoney, product } from "@/data/product";
import { BrandMark } from "@/components/brand-mark";
import { HorizonWord } from "@/components/horizon-word";
import { getDepositPerUnit } from "@/lib/presale";
import { cn } from "@/lib/utils";
import styles from "./footer.module.css";

const legalLinks = [
  { href: "/policies#shipping", label: "Shipping" },
  { href: "/policies#returns", label: "Returns" },
  { href: "/policies#privacy", label: "Privacy" },
  { href: "/policies#terms", label: "Terms" },
];

// Root-relative so they work from the policy and checkout pages too.
const siteLinks = [
  { href: "/#benefits", label: "Benefits" },
  { href: "/#colorways", label: "Colorways" },
  { href: "/#use-cases", label: "Outdoors" },
  { href: "/#specs", label: "Specs" },
  { href: "/#faq", label: "FAQ" },
];

/** Site footer. `cta` adds the pre-order block; the homepage turns it on. */
export function Footer({ cta = false }: { cta?: boolean }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div>
          <Link href="/" className={styles.logo} aria-label={`${product.brand} home`}>
            <BrandMark className={styles.mark} />
            <span className={cn("wordmark", styles.word)} aria-hidden>
              {product.brand}
            </span>
          </Link>
          <p className={styles.blurb}>
            {product.brand} by {product.manufacturer}: premium outdoor speaker cooler for cold storage and
            built-in entertainment. Based in {product.basedIn}, shipping from {product.shipsFrom}.
          </p>

          <div className={styles.cols}>
            <nav aria-label="Site">
              <h3>Explore</h3>
              <ul>
                {siteLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Policies">
              <h3>Policies</h3>
              <ul>
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3>Contact</h3>
              <ul>
                <li>
                  <a href={`mailto:${product.supportEmail}`}>{product.supportEmail}</a>
                </li>
                <li>Based in {product.basedIn}</li>
                <li>Ships from {product.shipsFrom}</li>
              </ul>
            </div>
          </div>
        </div>

        {cta ? (
          <div className={styles.cta}>
            <span className="eyebrow">
              {product.presale.enabled
                ? `${product.presale.badge} · ships ${product.presale.shipWindow}`
                : "Ready when you are"}
            </span>
            <h2>Take the {product.name} outdoors</h2>
            <p>
              {product.iceRetention} ice retention. {product.capacity} capacity. Waterproof, insulated, and
              sound-ready, from {product.priceDisplay}.{" "}
              {product.presale.enabled
                ? `Reserve 1–${product.checkout.maxQuantity} units with a ${formatMoney(getDepositPerUnit())} per-unit deposit. The balance is charged before your order ships.`
                : `Order 1–${product.checkout.maxQuantity} units.`}
            </p>
            <div className={styles.ctaRow}>
              <Link href={product.ctas.preSale.href} className={styles.primary}>
                {product.ctas.preSale.label} · {product.priceDisplay}
              </Link>
              <a href={product.ctas.wholesale.href} className={styles.ghost}>
                {product.ctas.wholesale.label}
              </a>
            </div>
          </div>
        ) : null}
      </div>

      <div className={styles.bar}>
        <div className={styles.rule}>
          <span>
            © {new Date().getFullYear()} {product.brand}. Manufactured by {product.manufacturer}.
          </span>
          <span>Secure payments powered by Stripe.</span>
        </div>
      </div>

      <div className={styles.horizon} aria-hidden>
        <HorizonWord className={cn(styles.horizonWord, "grad-silver")}>{product.brand}</HorizonWord>
        <div className={styles.horizonGlow} />
      </div>
    </footer>
  );
}
