import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { product } from "@/data/product";
import { saveOrder } from "@/lib/orders";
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

      const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
        limit: 10,
      });

      const productLine =
        lineItems.data.find((item) => {
          const description = (item.description ?? "").toLowerCase();
          return (
            !description.includes("shipping") &&
            !description.includes("freight") &&
            !description.includes("express") &&
            !description.includes("standard")
          );
        }) ?? lineItems.data[0];

      const quantity =
        productLine?.quantity ??
        Number(session.metadata?.initial_quantity ?? 1);

      const order = saveOrder({
        sessionId: session.id,
        paymentIntentId:
          typeof session.payment_intent === "string"
            ? session.payment_intent
            : session.payment_intent?.id ?? null,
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
        isPreorder: session.metadata?.fulfillment_type === "preorder",
        preorderShipEstimate: session.metadata?.preorder_ship_estimate ?? null,
        preorderShipDisplay: session.metadata?.preorder_ship_display ?? null,
        createdAt: new Date().toISOString(),
      });

      console.info("Stripe order fulfilled:", {
        sessionId: order.sessionId,
        isPreorder: order.isPreorder,
        shipEstimate: order.preorderShipEstimate,
        quantity: order.quantity,
        initialQuantity: order.initialQuantity,
        amountTotal: order.amountTotal,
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
