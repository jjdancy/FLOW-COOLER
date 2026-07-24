"use client";

import { BuyControls } from "@/components/buy-controls";

export function StickyBuyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-slate-950/95 p-3 backdrop-blur-md md:hidden">
      <BuyControls variant="sticky" />
    </div>
  );
}
