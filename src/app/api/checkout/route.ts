import { NextResponse } from "next/server";
import { getVariant, product, formatMoney } from "@/data/product";
import { checkoutSchema } from "@/lib/checkout-schema";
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

    const { quantity, color, shippingMethodId, customer, shipping } =
      parsed.data;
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

    const lineItems: {
      price_data: {
        currency: string;
        product_data: {
          name: string;
          description: string;
          images?: string[];
          metadata: Record<string, string>;
        };
        unit_amount: number;
      };
      quantity: number;
      adjustable_quantity?: {
        enabled: boolean;
        minimum: number;
        maximum: number;
      };
    }[] = [
      {
        price_data: {
          currency: product.currency,
          product_data: {
            name: `${product.brand} ${product.name} (${variant.name})`,
            description: `${product.capacity} · ${product.iceRetention} ice retention · by ${product.manufacturer}`,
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

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: customer.email,
      client_reference_id: product.sku,
      line_items: lineItems,
      success_url: `${siteUrl}${product.checkout.successPath}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}${product.checkout.cancelPath}`,
      phone_number_collection: { enabled: true },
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
    });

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
