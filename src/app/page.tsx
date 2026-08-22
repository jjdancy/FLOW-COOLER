import { Benefits } from "@/components/benefits";
import { ColorProvider } from "@/components/color-provider";
import { Colorways } from "@/components/colorways";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Navbar } from "@/components/navbar";
import { QuantityProvider } from "@/components/quantity-provider";
import { Specs } from "@/components/specs";
import { Statement } from "@/components/statement";
import { StickyBuyBar } from "@/components/sticky-buy-bar";
import { TrustStrip } from "@/components/trust-strip";
import { UseCases } from "@/components/use-cases";
import { product } from "@/data/product";

export default function HomePage() {
  return (
    <ColorProvider>
      <QuantityProvider>
        <Navbar />
        <main>
          <Hero />
          <TrustStrip />
          <Statement />
          <Benefits />
          <Marquee items={product.applications} />
          <Colorways />
          <UseCases />
          <Marquee items={product.features} />
          <Features />
          <Specs />
          <FinalCta />
          <Faq />
        </main>
        <Footer />
        <StickyBuyBar />
      </QuantityProvider>
    </ColorProvider>
  );
}
