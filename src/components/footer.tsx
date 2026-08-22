import Image from "next/image";
import Link from "next/link";
import { product } from "@/data/product";

const legalLinks = [
  { href: "/policies#shipping", label: "Shipping" },
  { href: "/policies#returns", label: "Returns" },
  { href: "/policies#privacy", label: "Privacy" },
  { href: "/policies#terms", label: "Terms" },
];

const siteLinks = [
  { href: "#benefits", label: "Benefits" },
  { href: "#colorways", label: "Colorways" },
  { href: "#use-cases", label: "Outdoors" },
  { href: "#specs", label: "Specs" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pb-28 text-foreground md:pb-12">
      <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="relative -ml-1 h-20 w-40">
              <Image
                src={product.logo.src}
                alt={product.logo.alt}
                fill
                className="object-contain object-left"
                sizes="160px"
              />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {product.brand} by {product.manufacturer}: premium outdoor speaker
              cooler for cold storage and built-in entertainment. Based in{" "}
              {product.basedIn}, shipping from {product.shipsFrom}.
            </p>
            <a
              href={`mailto:${product.supportEmail}`}
              className="headline mt-8 inline-block text-lg text-foreground underline-offset-8 transition-colors hover:text-brand hover:underline"
            >
              {product.supportEmail}
            </a>
          </div>

          <nav aria-label="Site">
            <p className="label-caps text-[11px] tracking-[0.28em] text-brand">
              Explore
            </p>
            <ul className="mt-6 space-y-4">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="headline text-lg text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Policies">
            <p className="label-caps text-[11px] tracking-[0.28em] text-brand">
              Policies
            </p>
            <ul className="mt-6 space-y-4">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="headline text-lg text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {product.brand}. Manufactured by{" "}
            {product.manufacturer}.
          </p>
          <p className="text-xs text-muted-foreground">
            Secure payments powered by Stripe.
          </p>
        </div>
      </div>
    </footer>
  );
}
