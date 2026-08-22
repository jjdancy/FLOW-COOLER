import { NextResponse } from "next/server";
import type Stripe from "stripe";
import {
  getVariant,
  preorder,
  preorderChargeLine,
  product,
  formatMoney,
} from "@/data/product";
import {
  checkoutSchema,
  preorderAcknowledgementError,
} from "@/lib/checkout-schema";
import { getSiteUrl, getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = checkoutSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid checkout details",
          issues: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const {
      quantity,
      color,
      shippingMethodId,
      customer,
      shipping,
      preorderAcknowledged,
    } = parsed.data;
    const variant = getVariant(color);
    const shippingMethod = product.checkout.shippingMethods.find(
      (method) => method.id === shippingMethodId
    );

    if (!shippingMethod) {
      return NextResponse.json(
        { error: "Invalid shipping method" },
        { status: 400 }
      );
    }

    // The schema already refuses an unacknowledged pre-order. Re-checking here
    // keeps that guarantee even if the schema is later relaxed: taking payment
    // for goods that have not shipped without a recorded disclosure is the one
    // thing this flow must never do.
    if (preorder.enabled && !preorderAcknowledged) {
      return NextResponse.json(
        { error: preorderAcknowledgementError },
        { status: 400 }
      );
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        {
          error:
            "Stripe is not configured. Add STRIPE_SECRET_KEY to your environment.",
        },
        { status: 500 }
      );
    }

    const stripe = getStripe();
    const siteUrl = getSiteUrl();
    const subtotal = product.price * quantity;
    const shippingAmount = shippingMethod.price;
    const total = subtotal + shippingAmount;

    // A pre-order is the same Stripe payment, but the customer is buying a unit
    // that has not shipped yet. The ship date and charge timing therefore have
    // to appear on Stripe's own Checkout page, not only on our form, and the
    // order has to carry a marker fulfillment can filter on.
    const preorderSuffix = preorder.enabled ? ` — ${preorder.badge}` : "";
    const preorderDescriptionPrefix = preorder.enabled
      ? `${preorder.badge} · ships ${preorder.estimatedShipDisplay} · `
      : "";
    const orderMetadata: Record<string, string> = preorder.enabled
      ? {
          fulfillment_type: "preorder",
          preorder_ship_estimate: preorder.estimatedShipDate,
          preorder_ship_display: preorder.estimatedShipDisplay,
          preorder_charge_mode: preorder.chargeMode,
          preorder_acknowledged_at: new Date().toISOString(),
        }
      : { fulfillment_type: "in_stock" };

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [
      {
        price_data: {
          currency: product.currency,
          product_data: {
            name: `${product.brand} ${product.name} (${variant.name})${preorderSuffix}`,
            description: `${preorderDescriptionPrefix}${product.capacity} · ${product.iceRetention} ice retention · by ${product.manufacturer}`,
            // Stripe requires publicly reachable HTTPS URLs, so skip in local dev.
            images: siteUrl.startsWith("https://")
              ? [`${siteUrl}${variant.image.src}`]
              : undefined,
            metadata: {
              sku: product.sku,
              model: product.model,
              manufacturer: product.manufacturer,
              color: variant.id,
            },
          },
          unit_amount: product.price,
        },
        quantity,
        adjustable_quantity: {
          enabled: true,
          minimum: product.checkout.minQuantity,
          maximum: product.checkout.maxQuantity,
        },
      },
    ];

    if (shippingAmount > 0) {
      lineItems.push({
        price_data: {
          currency: product.currency,
          product_data: {
            name: shippingMethod.name,
            description: shippingMethod.description,
            metadata: {
              type: "shipping",
            },
          },
          unit_amount: shippingAmount,
        },
        quantity: 1,
      });
    }

    const paymentIntentData: Stripe.Checkout.SessionCreateParams.PaymentIntentData =
      {
        description: preorder.enabled
          ? `${preorder.badge} · ${product.brand} ${product.name} (${variant.name}) × ${quantity} · ships ${preorder.estimatedShipDisplay}`
          : `${product.brand} ${product.name} (${variant.name}) × ${quantity}`,
        metadata: orderMetadata,
      };

    // "on_ship" holds the funds and captures them at dispatch instead of
    // charging now. Stripe authorizations lapse after about 7 days, which is
    // why `chargeMode` defaults to charging up front.
    if (preorder.enabled && preorder.chargeMode === "on_ship") {
      paymentIntentData.capture_method = "manual";
    }

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      mode: "payment",
      customer_email: customer.email,
      client_reference_id: product.sku,
      line_items: lineItems,
      success_url: `${siteUrl}${product.checkout.successPath}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}${product.checkout.cancelPath}`,
      phone_number_collection: { enabled: true },
      payment_intent_data: paymentIntentData,
      shipping_address_collection: {
        allowed_countries: [
          "AU",
          "NZ",
          "US",
          "CA",
          "GB",
          "SG",
          "JP",
          "DE",
          "FR",
        ],
      },
      metadata: {
        ...orderMetadata,
        sku: product.sku,
        product_name: `${product.brand} ${product.name}`,
        color: variant.id,
        color_name: variant.name,
        initial_quantity: String(quantity),
        shipping_method: shippingMethod.id,
        customer_name: customer.name,
        customer_phone: customer.phone,
        shipping_line1: shipping.line1,
        shipping_line2: shipping.line2 ?? "",
        shipping_city: shipping.city,
        shipping_state: shipping.state,
        shipping_postal_code: shipping.postalCode,
        shipping_country: shipping.country,
        order_subtotal: String(subtotal),
        order_shipping: String(shippingAmount),
        order_total: String(total),
        order_total_display: formatMoney(total),
      },
    };

    // Put the pre-order terms on Stripe's payment page too. The customer
    // agreed to them on our form, but this is the screen where the card is
    // actually charged, so it has to say what they are paying for and when it
    // arrives.
    if (preorder.enabled) {
      sessionParams.custom_text = {
        submit: {
          message: `${preorder.badge}: ships on or around ${preorder.estimatedShipDisplay}. ${preorderChargeLine()}`,
        },
        after_submit: {
          message: `Cancel any time before your unit ships for a full refund. Questions? ${product.supportEmail}`,
        },
      };
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error("Checkout session error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to create checkout session",
      },
      { status: 500 }
    );
  }
}
