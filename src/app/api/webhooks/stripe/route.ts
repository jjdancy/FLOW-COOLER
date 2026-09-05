import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { product } from "@/data/product";
import { saveOrder } from "@/lib/orders";
import { getPresaleTotals } from "@/lib/presale";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return NextResponse.json(
      { error: "Missing STRIPE_WEBHOOK_SECRET" },
      { status: 500 }
    );
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Missing STRIPE_SECRET_KEY" },
      { status: 500 }
    );
  }

  const stripe = getStripe();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  const payload = await request.text();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    console.error("Stripe webhook signature verification failed:", error);
    return NextResponse.json(
      { error: "Invalid webhook signature" },
      { status: 400 }
    );
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      // A pre-sale session bills a single deposit line item; shipping and the
      // rest of the unit price are charged later, off-session.
      const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
        limit: 10,
      });

      const depositLine = lineItems.data[0];
      const quantity =
        depositLine?.quantity ?? Number(session.metadata?.initial_quantity ?? 1);

      // Recompute rather than trusting the quoted metadata, so the stored
      // balance always matches the quantity Stripe actually charged for.
      const shippingAmount = Number(session.metadata?.order_shipping ?? 0);
      const totals = getPresaleTotals(quantity, shippingAmount);
      const depositPaid = session.amount_total ?? totals.depositDueToday;

      // The deposit's PaymentIntent carries the payment method Stripe saved via
      // setup_future_usage — that is what the balance charge reuses.
      const paymentIntentId =
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : session.payment_intent?.id ?? null;

      let paymentMethodId: string | null = null;

      if (paymentIntentId) {
        try {
          const paymentIntent =
            await stripe.paymentIntents.retrieve(paymentIntentId);
          paymentMethodId =
            typeof paymentIntent.payment_method === "string"
              ? paymentIntent.payment_method
              : paymentIntent.payment_method?.id ?? null;
        } catch (error) {
          // Losing the saved card is recoverable (it is on the Customer), so
          // record the order rather than failing the webhook.
          console.error(
            "Unable to read the saved payment method for the balance charge:",
            error
          );
        }
      }

      const order = saveOrder({
        sessionId: session.id,
        paymentIntentId,
        customerEmail: session.customer_details?.email ?? session.customer_email,
        customerName:
          session.customer_details?.name ??
          session.metadata?.customer_name ??
          null,
        sku: session.metadata?.sku ?? product.sku,
        productName:
          session.metadata?.product_name ??
          `${product.brand} ${product.name}`,
        color: session.metadata?.color ?? null,
        colorName: session.metadata?.color_name ?? null,
        quantity,
        initialQuantity: session.metadata?.initial_quantity
          ? Number(session.metadata.initial_quantity)
          : null,
        amountTotal: session.amount_total,
        currency: session.currency,
        shippingCountry:
          session.customer_details?.address?.country ??
          session.metadata?.shipping_country ??
          null,
        createdAt: new Date().toISOString(),
        depositPaid,
        balanceDue: totals.balanceDue,
        balanceStatus: "pending",
        balancePaymentIntentId: null,
        balanceChargedAt: null,
        balanceError: null,
        shippingMethodId: session.metadata?.shipping_method ?? null,
        shippingAmount,
        stripeCustomerId:
          typeof session.customer === "string"
            ? session.customer
            : session.customer?.id ?? null,
        paymentMethodId,
      });

      console.info("Pre-order deposit received:", {
        sessionId: order.sessionId,
        quantity: order.quantity,
        depositPaid: order.depositPaid,
        balanceDue: order.balanceDue,
        savedPaymentMethod: Boolean(order.paymentMethodId),
        email: order.customerEmail,
      });
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook handler error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
