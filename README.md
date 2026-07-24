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

## Project structure

```
src/data/product.ts          # Source of truth for product + checkout settings
src/components/              # Landing + checkout UI
src/app/page.tsx             # Landing page
src/app/checkout/page.tsx    # Checkout page
src/app/api/checkout/route.ts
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
- Support emails → `supportEmail` / `salesEmail` in the product config
- Visuals → `public/images/`
