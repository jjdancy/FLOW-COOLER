import type { Metadata } from "next";
import { preorder, preorderTerms, product } from "@/data/product";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: `Policies · ${product.brand}`,
  description: `Shipping, returns, privacy, and terms for the ${product.brand} ${product.name}.`,
};

const sections: { id: string; label: string }[] = [
  ...(preorder.enabled ? [{ id: "preorder", label: "Pre-orders" }] : []),
  { id: "shipping", label: "Shipping" },
  { id: "returns", label: "Returns" },
  { id: "privacy", label: "Privacy" },
  { id: "terms", label: "Terms" },
];

export default function PoliciesPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="headline text-[clamp(2.25rem,6vw,3.5rem)]">Policies</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Shipping, returns, privacy, and terms for the {product.name}
        </p>

        <nav
          aria-label="Policy sections"
          className="mt-8 flex flex-wrap gap-x-4 gap-y-2 border-b border-border pb-6"
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-16">
          {preorder.enabled ? (
            <section id="preorder" className="scroll-mt-28">
              <h2 className="headline text-[clamp(1.75rem,4vw,2.5rem)]">
                Pre-orders
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                What you agree to when you reserve a {product.name}
              </p>
              <div className="mt-6 space-y-6 text-base leading-relaxed text-muted-foreground">
                <p>{preorder.summary}</p>
                <h3 className="headline text-xl text-foreground">
                  Pre-order terms
                </h3>
                <ul className="list-disc space-y-2 pl-5">
                  {preorderTerms().map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
                <h3 className="headline text-xl text-foreground">
                  Cancelling a pre-order
                </h3>
                <p>
                  Email{" "}
                  <a
                    href={`mailto:${product.supportEmail}`}
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    {product.supportEmail}
                  </a>{" "}
                  with your order reference any time before your unit ships and
                  we will cancel it and refund you in full through Stripe,
                  typically within 5–10 business days.
                </p>
                <h3 className="headline text-xl text-foreground">
                  If the ship date moves
                </h3>
                <p>
                  Our current estimate is {preorder.estimatedShipDisplay}. If
                  that slips by more than {preorder.cancellationWindowDays} days
                  we will email you with the new date, and you can either keep
                  your place in the queue or cancel for a full refund. Your
                  statutory rights under Australian Consumer Law, and equivalent
                  consumer protections in your country, are not affected by
                  these terms.
                </p>
              </div>
            </section>
          ) : null}

          <section id="shipping" className="scroll-mt-28">
            <h2 className="headline text-[clamp(1.75rem,4vw,2.5rem)]">Shipping</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              How we deliver the {product.name}
            </p>
            <div className="mt-6 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                We&apos;re based in Australia and ship from Australia. Units leave
                in protective packaging designed for hard-sided coolers.
              </p>
              <h3 className="headline text-xl text-foreground">
                Shipping methods
              </h3>
              <ul className="list-disc space-y-2 pl-5">
                {product.checkout.shippingMethods.map((method) => (
                  <li key={method.id}>
                    <span className="font-medium text-foreground">
                      {method.name}
                    </span>{" "}
                    ({method.description}, {method.priceDisplay})
                  </li>
                ))}
              </ul>
              <h3 className="headline text-xl text-foreground">Notes</h3>
              <ul className="list-disc space-y-2 pl-5">
                {product.shippingNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p>
                Need freight for larger wholesale runs? Email{" "}
                <a
                  href={`mailto:${product.salesEmail}`}
                  className="text-foreground underline-offset-4 hover:underline"
                >
                  {product.salesEmail}
                </a>
                .
              </p>
            </div>
          </section>

          <section id="returns" className="scroll-mt-28">
            <h2 className="headline text-[clamp(1.75rem,4vw,2.5rem)]">
              Returns & refunds
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Simple policy for launch orders
            </p>
            <div className="mt-6 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                If your {product.name} arrives damaged or incorrect, contact us
                within 14 days of delivery at{" "}
                <a
                  href={`mailto:${product.supportEmail}`}
                  className="text-foreground underline-offset-4 hover:underline"
                >
                  {product.supportEmail}
                </a>{" "}
                with your order reference and photos.
              </p>
              <h3 className="headline text-xl text-foreground">
                Eligible returns
              </h3>
              <p>
                Unused items in original packaging may be eligible for return
                within 14 days, subject to inspection. Return shipping costs may
                apply unless the return is due to our error or a defect.
              </p>
              <h3 className="headline text-xl text-foreground">Refunds</h3>
              <p>
                Approved refunds are issued to the original payment method via
                Stripe, typically within 5–10 business days after we receive the
                returned item.
              </p>
              <h3 className="headline text-xl text-foreground">
                Wholesale / OEM
              </h3>
              <p>
                Custom OEM/ODM or freight wholesale orders may follow separate
                return terms agreed at the time of quote.
              </p>
            </div>
          </section>

          <section id="privacy" className="scroll-mt-28">
            <h2 className="headline text-[clamp(1.75rem,4vw,2.5rem)]">
              Privacy Policy
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Last updated: July 24, 2026
            </p>
            <div className="mt-6 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                {product.brand} (“we”, “us”) respects your privacy. This policy
                explains what information we collect when you browse this site or
                purchase the {product.name}, and how we use it.
              </p>
              <h3 className="headline text-xl text-foreground">
                Information we collect
              </h3>
              <p>
                When you check out, we collect your name, email, phone number,
                and shipping address so we can fulfill your order. Payment card
                details are processed by Stripe and are not stored on our
                servers.
              </p>
              <h3 className="headline text-xl text-foreground">
                How we use information
              </h3>
              <p>
                We use order details to process payments, ship products, send
                confirmations, and respond to support requests. We may also use
                aggregated analytics to improve the site experience.
              </p>
              <h3 className="headline text-xl text-foreground">Sharing</h3>
              <p>
                We share data with service providers required to operate checkout
                and fulfillment (for example Stripe and shipping carriers). We do
                not sell personal information.
              </p>
              <h3 className="headline text-xl text-foreground">Contact</h3>
              <p>
                Privacy questions:{" "}
                <a
                  href={`mailto:${product.supportEmail}`}
                  className="text-foreground underline-offset-4 hover:underline"
                >
                  {product.supportEmail}
                </a>
              </p>
            </div>
          </section>

          <section id="terms" className="scroll-mt-28">
            <h2 className="headline text-[clamp(1.75rem,4vw,2.5rem)]">
              Terms of Service
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Last updated: July 24, 2026
            </p>
            <div className="mt-6 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                By using this website and purchasing the {product.brand}{" "}
                {product.name}, you agree to these terms.
              </p>
              <h3 className="headline text-xl text-foreground">Orders</h3>
              <p>
                Product availability and pricing are as shown at checkout. Orders
                are limited to {product.checkout.minQuantity}–
                {product.checkout.maxQuantity} units per checkout unless
                otherwise arranged. We reserve the right to cancel or refund
                orders that cannot be fulfilled.
              </p>
              <h3 className="headline text-xl text-foreground">Payments</h3>
              <p>
                Payments are processed securely by Stripe. Prices are listed in
                USD unless otherwise stated. Taxes and duties may apply depending
                on destination.
              </p>
              <h3 className="headline text-xl text-foreground">
                Intellectual property
              </h3>
              <p>
                Site content, branding, and product imagery are owned by{" "}
                {product.brand} or its licensors and may not be reused without
                permission.
              </p>
              <h3 className="headline text-xl text-foreground">Contact</h3>
              <p>
                Questions about these terms:{" "}
                <a
                  href={`mailto:${product.supportEmail}`}
                  className="text-foreground underline-offset-4 hover:underline"
                >
                  {product.supportEmail}
                </a>
              </p>
            </div>
          </section>
        </div>
      </article>
    </PageShell>
  );
}
