import { NextResponse } from "next/server";
import { getVariant, product, formatMoney } from "@/data/product";
import { checkoutSchema } from "@/lib/checkout-schema";
import { getPresaleTotals, isQuotedShipping } from "@/lib/presale";
import { clientAddress, overLimit } from "@/lib/rate-limit";
import { getSiteUrl, getStripe } from "@/lib/stripe";

/** Where pre-orders can ship. Stripe no longer asks, so it is enforced here. */
const SHIPPING_COUNTRIES = new Set([
  "AU",
  "NZ",
  "US",
  "CA",
  "GB",
  "SG",
  "JP",
  "DE",
  "FR",
]);

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = checkoutSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid pre-order details",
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

    if (!SHIPPING_COUNTRIES.has(shipping.country)) {
      return NextResponse.json(
        { error: "We don't ship to that country yet" },
        { status: 400 }
      );
    }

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

    if (overLimit("checkout", clientAddress(request.headers.get("x-forwarded-for")), 10)) {
      return NextResponse.json(
        { error: "Too many attempts. Please wait a few minutes and try again." },
        { status: 429 },
      );
    }

    const stripe = getStripe();
    const siteUrl = getSiteUrl();
    const totals = getPresaleTotals(quantity, shippingMethod.price);

    if (totals.depositDueToday <= 0) {
      return NextResponse.json(
        { error: "Pre-sale deposit is not configured" },
        { status: 500 }
      );
    }

    const balanceDisplay = formatMoney(totals.balanceDue);
    // Freight is quoted after the order, so its balance covers the unit only.
    const balanceBreakdown = isQuotedShipping(shippingMethod.id)
      ? "unit balance; freight quoted separately"
      : `unit balance plus ${formatMoney(totals.shipping)} shipping`;

    // Only the deposit is billed today. Shipping is charged with the balance,
    // so it is deliberately not a line item here.
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: customer.email,
      client_reference_id: product.sku,
      line_items: [
        {
          price_data: {
            currency: product.currency,
            product_data: {
              name: `${product.brand} ${product.name} (${variant.name}) — pre-order deposit`,
              description: `${formatMoney(
                totals.depositPerUnit
              )} of the ${formatMoney(
                totals.unitPrice
              )} unit price, due today. Balance charged before shipping on ${
                product.presale.shipWindow
              }.`,
              // Stripe requires publicly reachable HTTPS URLs, so skip in local dev.
              images: siteUrl.startsWith("https://")
                ? [`${siteUrl}${variant.image.src}`]
                : undefined,
              metadata: {
                sku: product.sku,
                model: product.model,
                manufacturer: product.manufacturer,
                color: variant.id,
                type: "presale_deposit",
              },
            },
            unit_amount: totals.depositPerUnit,
          },
          // Quantity is fixed here: changing it on Stripe would desync the
          // balance we quoted and stored, so adjustable_quantity stays off.
          quantity: totals.quantity,
        },
      ],
      success_url: `${siteUrl}${product.checkout.successPath}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}${product.checkout.cancelPath}`,
      // A Customer plus a saved payment method is what makes the later
      // off-session balance charge possible.
      customer_creation: "always",
      payment_intent_data: {
        setup_future_usage: "off_session",
        // The site's form already collected the address, so it is passed in
        // rather than asked for again on Stripe's page.
        shipping: {
          name: customer.name,
          phone: customer.phone,
          address: {
            line1: shipping.line1,
            line2: shipping.line2 || undefined,
            city: shipping.city,
            state: shipping.state,
            postal_code: shipping.postalCode,
            country: shipping.country,
          },
        },
        metadata: {
          order_type: "presale_deposit",
          sku: product.sku,
          color: variant.id,
          quantity: String(totals.quantity),
        },
        description: `${product.brand} ${product.name} pre-order deposit (${totals.quantity} × ${variant.name})`,
      },
      custom_text: {
        submit: {
          message: `You're paying a ${formatMoney(
            totals.depositPerUnit
          )} deposit per unit today. The remaining ${balanceDisplay} (${balanceBreakdown}) is charged to this card before your order ships on ${
            product.presale.shipWindow
          }. Cancel any time before then for a full refund.`,
        },
      },
      metadata: {
        order_type: "presale",
        sku: product.sku,
        product_name: `${product.brand} ${product.name}`,
        color: variant.id,
        color_name: variant.name,
        initial_quantity: String(totals.quantity),
        shipping_method: shippingMethod.id,
        customer_name: customer.name,
        customer_phone: customer.phone,
        shipping_line1: shipping.line1,
        shipping_line2: shipping.line2 ?? "",
        shipping_city: shipping.city,
        shipping_state: shipping.state,
        shipping_postal_code: shipping.postalCode,
        shipping_country: shipping.country,
        order_subtotal: String(totals.subtotal),
        order_shipping: String(totals.shipping),
        order_total: String(totals.orderTotal),
        order_total_display: formatMoney(totals.orderTotal),
        deposit_per_unit: String(totals.depositPerUnit),
        deposit_due_today: String(totals.depositDueToday),
        balance_due: String(totals.balanceDue),
        balance_due_display: balanceDisplay,
        presale_ship_window: product.presale.shipWindow,
        presale_terms_accepted: "true",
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
    console.error("Pre-order deposit session error:", error);
    return NextResponse.json(
      { error: "Unable to start the pre-order. Please try again." },
      { status: 500 }
    );
  }
}
