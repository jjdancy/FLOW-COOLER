"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { product } from "@/data/product";
import { CtaLink } from "@/components/cta-link";
import { cn } from "@/lib/utils";

const links = [
  { href: "#benefits", label: "Benefits" },
  { href: "#colorways", label: "Colorways" },
  { href: "#use-cases", label: "Outdoors" },
  { href: "#specs", label: "Specs" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div
        className={cn(
          "mx-auto flex h-28 max-w-6xl items-center justify-between px-4 sm:h-32 sm:px-6 lg:h-36 lg:px-8",
          open && "relative z-10 bg-background md:bg-transparent"
        )}
      >
        <Link
          href="/"
          className="relative block h-20 w-40 shrink-0 sm:h-24 sm:w-48 lg:h-28 lg:w-56"
          onClick={() => setOpen(false)}
        >
          <Image
            src={product.logo.src}
            alt={product.logo.alt}
            fill
            className="object-contain object-left"
            sizes="224px"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.href}
                href={link.href}
                className="label-caps text-xs tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="label-caps text-xs tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <CtaLink
          href={product.ctas.preSale.href}
          className="hidden h-10 px-5 text-sm sm:inline-flex"
        >
          {product.ctas.preSale.label}
        </CtaLink>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex size-11 shrink-0 items-center justify-center rounded-lg text-foreground transition hover:bg-card md:hidden"
        >
          {open ? (
            <X className="size-6" aria-hidden />
          ) : (
            <Menu className="size-6" aria-hidden />
          )}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-background px-4 pb-6 md:hidden">
          <nav className="flex flex-col divide-y divide-border">
            {links.map((link) =>
              link.href.startsWith("#") ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="headline py-4 text-xl text-foreground/85 transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="headline py-4 text-xl text-foreground/85 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>
          <CtaLink href={product.ctas.preSale.href} className="mt-5 w-full">
            {product.ctas.preSale.label}
          </CtaLink>
        </div>
      ) : null}
    </header>
  );
}
