import type { Metadata } from "next";
import Link from "next/link";
import { product, formatMoney } from "@/data/product";
import { CtaLink } from "@/components/cta-link";
import { PageShell } from "@/components/page-shell";
import { getOrder } from "@/lib/orders";
import { getStripe } from "@/lib/stripe";

export const metadata: Metadata = {
  title: `Order confirmed · ${product.brand}`,
  description: `Thank you for your ${product.brand} order.`,
};

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const sessionId = params.session_id;

  let quantity: number | null = null;
  let amountTotal: number | null = null;
  let customerEmail: string | null = null;
  let colorName: string | null = null;

  if (sessionId && process.env.STRIPE_SECRET_KEY) {
    try {
      const stored = getOrder(sessionId);
      if (stored) {
        quantity = stored.quantity;
        amountTotal = stored.amountTotal;
        customerEmail = stored.customerEmail;
        colorName = stored.colorName;
      } else {
        const stripe = getStripe();
        const session = await stripe.checkout.sessions.retrieve(sessionId, {
          expand: ["line_items"],
        });
        const lineItems = session.line_items?.data ?? [];
        const productLine =
          lineItems.find((item) =>
            (item.description ?? "").includes(product.name)
          ) ?? lineItems[0];
        quantity = productLine?.quantity ?? null;
        amountTotal = session.amount_total;
        customerEmail =
          session.customer_details?.email ?? session.customer_email;
        colorName = session.metadata?.color_name ?? null;
      }
    } catch (error) {
      console.error("Unable to load Stripe session for success page:", error);
    }
  }

  return (
    <PageShell>
      <div className="mx-auto flex max-w-2xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
          Payment received
        </p>
        <h1 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
          Thank you. Your order is confirmed.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          We&apos;ve received your payment for the {product.brand}{" "}
          {product.name}. A confirmation email is on its way with your receipt
          and shipping updates.
        </p>

        <div className="mt-8 space-y-3 border border-border bg-slate-50 p-5 text-sm leading-relaxed text-muted-foreground">
          {colorName ? (
            <p>
              <span className="font-semibold text-foreground">Color:</span>{" "}
              {colorName}
            </p>
          ) : null}
          {quantity !== null ? (
            <p>
              <span className="font-semibold text-foreground">Quantity:</span>{" "}
              {quantity} unit{quantity === 1 ? "" : "s"}
            </p>
          ) : null}
          {amountTotal !== null ? (
            <p>
              <span className="font-semibold text-foreground">Total paid:</span>{" "}
              {formatMoney(amountTotal)}
            </p>
          ) : null}
          {customerEmail ? (
            <p>
              <span className="font-semibold text-foreground">Email:</span>{" "}
              {customerEmail}
            </p>
          ) : null}
          <p>
            <span className="font-semibold text-foreground">Next steps:</span>{" "}
            we&apos;ll prepare your cooler for shipment from Australia and email
            tracking when it leaves our warehouse.
          </p>
          <p>
            Questions? Reach us at{" "}
            <a
              href={`mailto:${product.supportEmail}`}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {product.supportEmail}
            </a>
            .
          </p>
          {sessionId ? (
            <p className="break-all text-xs">
              Reference: <span className="font-mono">{sessionId}</span>
            </p>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/" className="bg-brand text-white hover:bg-brand/90">
            Back to product
          </CtaLink>
          <Link
            href="/policies#shipping"
            className="inline-flex h-12 items-center justify-center rounded-md border border-border px-7 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Shipping info
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
