import type { Metadata } from "next";
import { preorder, product, formatMoney } from "@/data/product";
import { CtaLink } from "@/components/cta-link";
import { PageShell } from "@/components/page-shell";
import { PreorderNotice } from "@/components/preorder-notice";
import { getOrder } from "@/lib/orders";
import { getStripe } from "@/lib/stripe";

export const metadata: Metadata = {
  title: preorder.enabled
    ? `Pre-order confirmed · ${product.brand}`
    : `Order confirmed · ${product.brand}`,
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
  // Falls back to the current setting only when there is no order to read,
  // so an in-stock order placed before pre-orders opened never shows
  // pre-order copy.
  let isPreorderOrder = preorder.enabled;
  let shipDisplay: string | null = preorder.enabled
    ? preorder.estimatedShipDisplay
    : null;

  if (sessionId && process.env.STRIPE_SECRET_KEY) {
    try {
      const stored = getOrder(sessionId);
      if (stored) {
        quantity = stored.quantity;
        amountTotal = stored.amountTotal;
        customerEmail = stored.customerEmail;
        colorName = stored.colorName;
        isPreorderOrder = stored.isPreorder;
        shipDisplay = stored.preorderShipDisplay;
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
        isPreorderOrder = session.metadata?.fulfillment_type === "preorder";
        shipDisplay = session.metadata?.preorder_ship_display ?? null;
      }
    } catch (error) {
      console.error("Unable to load Stripe session for success page:", error);
    }
  }

  return (
    <PageShell>
      <div className="mx-auto flex max-w-2xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="label-caps text-[11px] tracking-[0.28em] text-brand">
          {isPreorderOrder ? "Pre-order confirmed" : "Payment received"}
        </p>
        <h1 className="headline mt-6 text-[clamp(2.25rem,6vw,3.5rem)]">
          {isPreorderOrder
            ? "Thank you. Your pre-order is reserved."
            : "Thank you. Your order is confirmed."}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {isPreorderOrder ? (
            <>
              We&apos;ve reserved your {product.brand} {product.name}
              {shipDisplay ? ` for the shipment starting ${shipDisplay}` : ""}. A
              confirmation email is on its way with your receipt, and we&apos;ll
              email tracking as soon as your unit ships.
            </>
          ) : (
            <>
              We&apos;ve received your payment for the {product.brand}{" "}
              {product.name}. A confirmation email is on its way with your
              receipt and shipping updates.
            </>
          )}
        </p>

        <div className="mt-10 space-y-3 rounded-lg border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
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
          {isPreorderOrder && shipDisplay ? (
            <p>
              <span className="font-semibold text-foreground">
                Estimated ship date:
              </span>{" "}
              {shipDisplay}
            </p>
          ) : null}
          <p>
            <span className="font-semibold text-foreground">Next steps:</span>{" "}
            {isPreorderOrder
              ? "your unit is queued for the next production run. We'll email tracking as soon as it ships from Australia, and you can cancel for a full refund any time before then."
              : "we'll prepare your cooler for shipment from Australia and email tracking when it leaves our warehouse."}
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

        {isPreorderOrder ? (
          <PreorderNotice variant="panel" className="mt-6" />
        ) : null}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/">Back to product</CtaLink>
          <CtaLink href="/policies#shipping" variant="outline">
            Shipping info
          </CtaLink>
        </div>
      </div>
    </PageShell>
  );
}
