import Image from "next/image";
import Link from "next/link";
import { product } from "@/data/product";
import { CtaLink } from "@/components/cta-link";
import { Footer } from "@/components/footer";

export function PageShell({
  children,
  showBuy = true,
}: {
  children: React.ReactNode;
  showBuy?: boolean;
}) {
  return (
    <div className="flex min-h-full flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-24 max-w-6xl items-center justify-between gap-4 px-4 sm:h-28 sm:px-6 lg:h-32 lg:px-8">
          <Link href="/" className="relative block h-16 w-36 shrink-0 sm:h-20 sm:w-44 lg:h-24 lg:w-52">
            <Image
              src={product.logo.src}
              alt={product.logo.alt}
              fill
              className="object-contain object-left"
              sizes="208px"
            />
          </Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/policies"
              className="label-caps text-xs tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Policies
            </Link>
            {showBuy ? (
              <CtaLink
                href={product.ctas.preSale.href}
                className="h-10 px-5 text-sm"
              >
                {product.ctas.preSale.label}
              </CtaLink>
            ) : (
              <Link
                href="/"
                className="label-caps text-xs tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Back to product
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
