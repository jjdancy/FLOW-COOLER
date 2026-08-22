import { Stripe } from "stripe";

let stripeClient: Stripe | null = null;

function getSecretKey(): string {
  const key = process.env.STRIPE_SECRET_KEY?.trim().replace(/^["']|["']$/g, "");

  if (!key) {
    throw new Error("Missing STRIPE_SECRET_KEY environment variable.");
  }

  return key;
}

export function getStripe(): Stripe {
  if (!stripeClient) {
    stripeClient = new Stripe(getSecretKey(), {
      apiVersion: "2026-06-24.dahlia",
      typescript: true,
    });
  }

  return stripeClient;
}

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return url.replace(/\/$/, "");
}
