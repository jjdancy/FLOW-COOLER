import type { Metadata } from "next";
import { ColorProvider } from "@/components/color-provider";
import { Colorways } from "@/components/colorways";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ProductJsonLd } from "@/components/product-json-ld";
import { Specs } from "@/components/specs";
import { StickyBuyBar } from "@/components/sticky-buy-bar";
import { UseCases } from "@/components/use-cases";
import { Why } from "@/components/why";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <ColorProvider>
      <ProductJsonLd />
      <Navbar />
      <main>
        <Hero />
        <Why />
        <UseCases />
        <Colorways />
        <Features />
        <Specs />
        <Faq />
      </main>
      <Footer cta />
      <StickyBuyBar />
    </ColorProvider>
  );
}
