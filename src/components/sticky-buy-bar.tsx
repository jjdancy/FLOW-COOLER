"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatMoney, product } from "@/data/product";
import { useColor } from "@/components/color-provider";
import { getDepositPerUnit } from "@/lib/presale";
import { cn } from "@/lib/utils";

/** Mobile-only pre-order pill. Slides in once the hero is mostly behind you and leaves before the footer. */
export function StickyBuyBar() {
  const { colorId } = useColor();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const footer = document.querySelector("footer");
    const onScroll = () => {
      const y = window.scrollY;
      const pastHero = y > (hero?.offsetHeight ?? 600) * 0.65;
      const beforeFooter = !footer || y + window.innerHeight < footer.offsetTop + 160;
      setVisible(pastHero && beforeFooter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <aside
      aria-label="Quick pre-order"
      inert={!visible}
      className={cn(
        "glass fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-full py-2 pr-2 pl-5 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] md:hidden",
        visible ? "translate-y-0" : "translate-y-[150%]"
      )}
    >
      <div>
        <p className="headline text-2xl leading-none">{product.priceDisplay}</p>
        <p className="text-[11.5px] text-muted-foreground">
          {product.presale.enabled
            ? `${formatMoney(getDepositPerUnit())} deposit today · ships ${product.presale.shipWindow}`
            : `${product.name} ${product.model}`}
        </p>
      </div>
      <Link
        href={`${product.ctas.preSale.href}?quantity=${product.checkout.defaultQuantity}&color=${colorId}`}
        className="inline-flex h-10 shrink-0 items-center rounded-full bg-foreground px-[18px] text-sm font-semibold text-background transition-colors hover:bg-white"
      >
        {product.ctas.preSale.label}
      </Link>
    </aside>
  );
}
