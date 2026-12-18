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

## How the pre-sale works

The cooler is sold ahead of its first production run. Customers pay a **per-unit
deposit** now and the **balance plus shipping** later, before the unit ships.
There is no immediate "buy now" path.

### Deposit (customer-facing, automated)

1. Customer sets quantity on the product page (default 1, range 1–10)
2. **Pre-Order** opens `/checkout?quantity=N&color=ID` showing the deposit and balance split
3. Checkout form collects contact, shipping address, shipping method, and explicit consent to the pre-sale terms
4. `POST /api/checkout` creates a Stripe Checkout Session that charges **only the deposit**, with
   `customer_creation: "always"` and `payment_intent_data.setup_future_usage: "off_session"` so the
   card is saved for the balance
5. Success → `/success` · Cancel → `/cancel`
6. Stripe webhook (`/api/webhooks/stripe`) links the deposit payment to its order and marks the
   balance pending

### Where orders are stored

Orders live in Stripe, not in the app. Each pre-order is its paid Checkout Session (what was
ordered, in the session metadata), and its balance state (`balance_status`,
`balance_payment_intent_id`, `balance_charged_at`, `balance_error`) is metadata on the deposit
PaymentIntent. That survives restarts and redeploys with no database to run, and can be read
in the Stripe Dashboard under Payments.

The customer's shipping address is collected on the site's checkout form and passed to Stripe,
so Stripe's page does not ask for it again. Allowed shipping countries are enforced in
`src/app/api/checkout/route.ts`.

Quantity is **not** adjustable on Stripe Checkout: changing it there would desync the balance that
was quoted, consented to, and stored.

### Balance (back-office, deliberately manual)

When a unit is ready to ship, charge the remainder off-session:

```ts
import { chargePresaleBalance } from "@/lib/presale-balance";

await chargePresaleBalance(sessionId);
// freight orders are quoted after the pre-order, so pass the final amount:
await chargePresaleBalance(sessionId, { amount: 92900 });
```

`await listOrdersAwaitingBalance()` in `src/lib/orders.ts` returns the queue of orders still owing.

This bills a customer who is not present, so it is **not exposed as a public route** — call it from
an authenticated admin action, a fulfilment script, or a queue worker, and only after the notice
period promised in `product.presale.terms`. The call is idempotent per checkout session, so a retry
cannot double-charge. If the card needs the customer present (expired, or the bank wants
authentication) the order is marked `failed` with the reason, and you should email the customer a
fresh payment link rather than retrying.

Pre-sale settings (deposit amount, ship window, terms) live under `presale` in
`src/data/product.ts`; price, quantity limits, and shipping methods sit alongside it.

> **Before going live:** set `presale.shipWindow` to your real ship window, confirm
> `presale.depositPerUnit`, and swap the in-memory order store in `src/lib/orders.ts` for a
> database. Pre-sale orders must outlive a deploy — the balance is charged weeks after the deposit,
> and losing the saved-card references means losing the ability to collect it.

### Local webhook testing

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

## Project structure

```
src/data/product.ts          # Source of truth for product + pre-sale + checkout settings
src/components/              # Landing + checkout UI
src/app/page.tsx             # Landing page
src/app/checkout/page.tsx    # Pre-order page
src/app/api/checkout/route.ts        # Creates the deposit Checkout Session
src/app/api/webhooks/stripe/route.ts # Records deposit, balance, saved card
src/lib/presale.ts           # Deposit / balance math (shared client + server)
src/lib/presale-balance.ts   # Off-session balance charge (admin use only)
src/lib/orders.ts            # Order store + awaiting-balance queue
src/lib/stripe.ts            # Stripe server helper
```

## Deploy

1. Push the repo to GitHub
2. Import the project on [Vercel](https://vercel.com) (or your host)
3. Add the same environment variables in the host dashboard
4. Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://yourdomain.com`)
5. In Stripe Dashboard, confirm success/cancel URLs match your domain
6. Deploy

The Stripe webhook is required, not optional: it is what records the saved card and the outstanding
balance for each pre-order.

## Customize

- Price / deposit / ship window / specs / FAQ → `src/data/product.ts`
- Support emails → `supportEmail` / `salesEmail` in the product config
- Visuals → `public/images/`
