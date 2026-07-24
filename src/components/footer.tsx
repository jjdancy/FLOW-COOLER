import Image from "next/image";
import Link from "next/link";
import { product } from "@/data/product";

const legalLinks = [
  { href: "/policies#shipping", label: "Shipping" },
  { href: "/policies#returns", label: "Returns" },
  { href: "/policies#privacy", label: "Privacy" },
  { href: "/policies#terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-slate-950 pb-24 text-white md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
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
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            {product.brand} by {product.manufacturer}: premium outdoor speaker
            cooler for cold storage and built-in entertainment. Based in{" "}
            {product.basedIn}, shipping from {product.shipsFrom}.
          </p>
          <p className="mt-4 text-sm text-white/55">
            Support:{" "}
            <a
              href={`mailto:${product.supportEmail}`}
              className="text-white underline-offset-4 hover:underline"
            >
              {product.supportEmail}
            </a>
          </p>
        </div>

        <div>
          <Link
            href="/policies"
            className="text-sm font-semibold tracking-wide text-white transition-colors hover:text-white/80"
          >
            Policies
          </Link>
          <ul className="mt-3 space-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/55 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide">Checkout</p>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            Secure payments powered by Stripe. Cards accepted at checkout.
          </p>
          <p className="mt-4 text-xs text-white/40">
            © {new Date().getFullYear()} {product.brand}. Manufactured by{" "}
            {product.manufacturer}.
          </p>
        </div>
      </div>
    </footer>
  );
}
