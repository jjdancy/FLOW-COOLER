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
  { href: "#use-cases", label: "Outdoors" },
  { href: "#specs", label: "Specs" },
  { href: "#faq", label: "FAQ" },
  { href: "/policies", label: "Policies" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div
        className={cn(
          "mx-auto flex h-28 max-w-6xl items-center justify-between px-4 sm:h-32 sm:px-6 lg:h-36 lg:px-8",
          open && "relative z-10 bg-slate-950 md:bg-transparent"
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

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <CtaLink
          href={product.ctas.buyNow.href}
          className="hidden h-10 bg-white px-4 text-sm text-slate-950 hover:bg-white/90 sm:inline-flex"
        >
          {product.ctas.buyNow.label}
        </CtaLink>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex size-11 shrink-0 items-center justify-center rounded-md text-white transition hover:bg-white/10 md:hidden"
        >
          {open ? (
            <X className="size-6" aria-hidden />
          ) : (
            <Menu className="size-6" aria-hidden />
          )}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-slate-950 px-4 pb-6 md:hidden">
          <nav className="flex flex-col divide-y divide-white/10">
            {links.map((link) =>
              link.href.startsWith("#") ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-4 text-base font-medium text-white/80 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-4 text-base font-medium text-white/80 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>
          <CtaLink
            href={product.ctas.buyNow.href}
            className="mt-4 h-12 w-full bg-brand text-white hover:bg-brand/90"
          >
            {product.ctas.buyNow.label}
          </CtaLink>
        </div>
      ) : null}
    </header>
  );
}
