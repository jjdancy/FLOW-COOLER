# FLOW COOLER Speaker Cooler

Premium single-product ecommerce site for the **FLOW COOLER Speaker Cooler** (by AHIC), with a branded landing page and Stripe Checkout.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- `next/image`
- Stripe Checkout

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `STRIPE_SECRET_KEY` | Server-side Stripe secret (creates Checkout Sessions) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Publishable key (available for future client Stripe.js use) |
| `STRIPE_WEBHOOK_SECRET` | Verifies Stripe webhooks at `/api/webhooks/stripe` |
| `NEXT_PUBLIC_SITE_URL` | Absolute site URL for redirects + product image URLs in Stripe |

Use Stripe **test** keys locally. Switch to live keys only in production.

## How checkout works

1. Customer sets quantity on the product page (default 1, range 1–10)
2. **Buy Now** opens `/checkout?quantity=N` with a live total
3. Checkout form collects contact, shipping address, and shipping method
4. `POST /api/checkout` creates a Stripe Checkout Session with `adjustable_quantity` enabled
5. Customer can still change quantity on Stripe Checkout before paying
6. Success → `/success` · Cancel → `/cancel`
7. Stripe webhook (`/api/webhooks/stripe`) stores the final paid quantity

Product price, quantity limits, and shipping methods live in `src/data/product.ts`.

### Local webhook testing

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

## Pre-orders

Pre-ordering lets customers buy and pay for a unit before stock is on hand. It
uses the same Stripe Checkout flow — nothing extra to set up in Stripe — with
pre-order framing on the site and a pre-order marker on the order.

Everything is controlled by the `preorder` block in `src/data/product.ts`:

| Setting | What it does |
| --- | --- |
| `enabled` | Master switch. `false` returns the site to normal in-stock selling and removes every pre-order badge, notice, and disclosure. |
| `ctaLabel` | Replaces "Buy Now" on every buy button while pre-orders are open. |
| `chargeMode` | `"now"` charges the card at checkout (the default). `"on_ship"` only authorizes the card and captures at dispatch. |
| `estimatedShipDate` | ISO date you expect to start shipping. |
| `estimatedShipDisplay` / `shipNote` / `summary` | How the ship estimate is worded for customers. |
| `terms` | Bullet terms shown at checkout and on `/policies#preorder`. |
| `cancellationWindowDays` | How far the ship date can slip before you contact customers. |
| `faqs` | Extra FAQ entries added to the landing page. |

### Before you switch it on

**Set `estimatedShipDate` and the display strings to a real date.** They ship
with a placeholder. Taking payment for goods you have not shipped obliges you —
under Australian Consumer Law, and the FTC Mail Order Rule for US buyers — to
give a specific, good-faith shipping estimate and to let the customer cancel
for a refund if it slips. The site's copy promises both, so honour both.

### What turning it on changes

- Buy buttons read **Pre-order Now**; hero, checkout, and final CTA show the ship estimate
- Checkout requires an explicit acknowledgement checkbox before payment can start
- The Stripe Checkout page itself carries the ship date, charge timing, and cancellation right (`custom_text`)
- Orders carry `fulfillment_type: "preorder"` plus the quoted ship date in Stripe metadata, on both the session and the PaymentIntent
- `/success` confirms a reservation rather than a dispatch
- `/policies#preorder` (also at `/preorder`) publishes the full pre-order terms
- Three pre-order FAQs appear on the landing page

The acknowledgement is enforced in `src/lib/checkout-schema.ts`, which runs in
the browser *and* in `POST /api/checkout`, so the API cannot be called around
the checkbox.

### A note on `chargeMode: "on_ship"`

Card authorizations expire after roughly 7 days. If you authorize at order time
and cannot dispatch inside that window, the hold lapses and the sale is lost.
Use `"on_ship"` only for short lead times; for a normal multi-week pre-order,
keep `"now"`. All customer-facing copy (the acknowledgement, the terms, the
Stripe payment page) is derived from this setting, so it always matches what
actually happens to the card.

### Fulfilling pre-orders

Filter on the `fulfillment_type` metadata key in the Stripe Dashboard to
separate pre-orders from in-stock sales. `preorder_ship_estimate` records the
date each customer was quoted, which is the date you owe them even if the
config date later moves. With `chargeMode: "on_ship"`, capture each PaymentIntent
as you dispatch.

## Project structure

```
src/data/product.ts          # Source of truth for product + checkout settings
src/components/              # Landing + checkout UI
src/app/page.tsx             # Landing page
src/app/checkout/page.tsx    # Checkout page
src/app/api/checkout/route.ts
src/components/preorder-notice.tsx  # Pre-order badge / ship note / terms panel
src/lib/checkout-schema.ts   # Shared validation, incl. pre-order acknowledgement
src/lib/stripe.ts            # Stripe server helper
```

## Deploy

1. Push the repo to GitHub
2. Import the project on [Vercel](https://vercel.com) (or your host)
3. Add the same environment variables in the host dashboard
4. Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://yourdomain.com`)
5. In Stripe Dashboard, confirm success/cancel URLs match your domain
6. Deploy

Optional: add a Stripe webhook endpoint later (using `STRIPE_WEBHOOK_SECRET`) to automate fulfillment emails or inventory.

## Customize

- Price / specs / FAQ → `src/data/product.ts`
- Pre-order window, ship date, and terms → `preorder` in `src/data/product.ts`
- Support emails → `supportEmail` / `salesEmail` in the product config
- Visuals → `public/images/`
