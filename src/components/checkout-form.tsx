"use client";

import Image from "next/image";
import { useMemo, useState, useTransition } from "react";
import {
  preorder,
  preorderAcknowledgementText,
  product,
  formatMoney,
  getVariant,
  type ColorId,
  type ShippingMethodId,
} from "@/data/product";
import { ColorSelector } from "@/components/color-selector";
import { PreorderNotice } from "@/components/preorder-notice";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { clamp, cn } from "@/lib/utils";
import { checkoutSchema } from "@/lib/checkout-schema";

type FormState = {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "AU",
};

export function CheckoutForm({
  initialQuantity = product.checkout.defaultQuantity,
  initialColor = product.variants[0].id,
}: {
  initialQuantity?: number;
  initialColor?: ColorId;
}) {
  const [quantity, setQuantity] = useState<number>(initialQuantity);
  const [color, setColor] = useState<ColorId>(initialColor);
  const [shippingMethodId, setShippingMethodId] = useState<ShippingMethodId>(
    product.checkout.shippingMethods[0].id
  );
  const [form, setForm] = useState<FormState>(initialForm);
  const [preorderAcknowledged, setPreorderAcknowledged] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const shippingMethod =
    product.checkout.shippingMethods.find(
      (method) => method.id === shippingMethodId
    ) ?? product.checkout.shippingMethods[0];
  const variant = getVariant(color);

  const subtotal = product.price * quantity;
  const shipping = shippingMethod.price;
  const tax = Math.round(subtotal * product.checkout.taxRate);
  const total = subtotal + shipping + tax;

  const summaryRows = useMemo(
    () => [
      { label: "Subtotal", value: formatMoney(subtotal) },
      {
        label: "Shipping",
        value:
          shipping === 0 && shippingMethod.id === "freight"
            ? "Quoted after order"
            : formatMoney(shipping),
      },
      { label: product.checkout.taxLabel, value: formatMoney(tax) },
    ],
    [shipping, shippingMethod.id, subtotal, tax]
  );

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    startTransition(async () => {
      try {
        const payload = {
          quantity,
          color,
          shippingMethodId,
          customer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
          },
          preorderAcknowledged,
          shipping: {
            line1: form.line1,
            line2: form.line2 || undefined,
            city: form.city,
            state: form.state,
            postalCode: form.postalCode,
            country: form.country.toUpperCase(),
          },
        };

        const local = checkoutSchema.safeParse(payload);
        if (!local.success) {
          const nextErrors: Record<string, string> = {};
          for (const issue of local.error.issues) {
            const key = issue.path.join(".") || "form";
            if (!nextErrors[key]) nextErrors[key] = issue.message;
          }
          setFieldErrors(nextErrors);
          setFormError("Please fix the highlighted fields.");
          return;
        }

        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(local.data),
        });

        const data = (await response.json()) as {
          url?: string;
          error?: string;
        };

        if (!response.ok) {
          setFormError(data.error ?? "Unable to start checkout");
          return;
        }

        if (!data.url) {
          setFormError("Checkout URL missing from response");
          return;
        }

        window.location.assign(data.url);
      } catch {
        setFormError("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
      <form onSubmit={onSubmit} className="order-2 space-y-8 lg:order-1">
        <FieldSet>
          <FieldLegend>Contact</FieldLegend>
          <FieldGroup>
            <Field data-invalid={!!fieldErrors["customer.name"] || undefined}>
              <FieldLabel htmlFor="name">Full name</FieldLabel>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="h-11"
                aria-invalid={!!fieldErrors["customer.name"]}
              />
              {fieldErrors["customer.name"] ? (
                <FieldError>{fieldErrors["customer.name"]}</FieldError>
              ) : null}
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field data-invalid={!!fieldErrors["customer.email"] || undefined}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="h-11"
                />
                {fieldErrors["customer.email"] ? (
                  <FieldError>{fieldErrors["customer.email"]}</FieldError>
                ) : null}
              </Field>

              <Field data-invalid={!!fieldErrors["customer.phone"] || undefined}>
                <FieldLabel htmlFor="phone">Phone</FieldLabel>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="h-11"
                />
                {fieldErrors["customer.phone"] ? (
                  <FieldError>{fieldErrors["customer.phone"]}</FieldError>
                ) : null}
              </Field>
            </div>
          </FieldGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend>Shipping address</FieldLegend>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="line1">Address</FieldLabel>
              <Input
                id="line1"
                name="line1"
                autoComplete="address-line1"
                required
                value={form.line1}
                onChange={(e) => updateField("line1", e.target.value)}
                className="h-11"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="line2">Apartment, suite (optional)</FieldLabel>
              <Input
                id="line2"
                name="line2"
                autoComplete="address-line2"
                value={form.line2}
                onChange={(e) => updateField("line2", e.target.value)}
                className="h-11"
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="city">City</FieldLabel>
                <Input
                  id="city"
                  name="city"
                  autoComplete="address-level2"
                  required
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className="h-11"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="state">State / Province</FieldLabel>
                <Input
                  id="state"
                  name="state"
                  autoComplete="address-level1"
                  required
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  className="h-11"
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="postalCode">Postal code</FieldLabel>
                <Input
                  id="postalCode"
                  name="postalCode"
                  autoComplete="postal-code"
                  required
                  value={form.postalCode}
                  onChange={(e) => updateField("postalCode", e.target.value)}
                  className="h-11"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="country">Country code</FieldLabel>
                <Input
                  id="country"
                  name="country"
                  autoComplete="country"
                  required
                  maxLength={2}
                  value={form.country}
                  onChange={(e) =>
                    updateField("country", e.target.value.toUpperCase())
                  }
                  className="h-11 uppercase"
                />
                <FieldDescription>ISO code, e.g. AU, NZ, US</FieldDescription>
              </Field>
            </div>
          </FieldGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend>Color, quantity & shipping</FieldLegend>
          <FieldGroup>
            <Field>
              <ColorSelector
                theme="light"
                value={color}
                onChange={setColor}
                variants={product.variants}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="quantity">Quantity</FieldLabel>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="size-11"
                  onClick={() =>
                    setQuantity((q) =>
                      clamp(q - 1, product.checkout.minQuantity, product.checkout.maxQuantity)
                    )
                  }
                  aria-label="Decrease quantity"
                >
                  −
                </Button>
                <Input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min={product.checkout.minQuantity}
                  max={product.checkout.maxQuantity}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      clamp(
                        Number(e.target.value) || product.checkout.minQuantity,
                        product.checkout.minQuantity,
                        product.checkout.maxQuantity
                      )
                    )
                  }
                  className="h-11 w-24 text-center"
                />
                <Button
                  type="button"
                  variant="outline"
                  className="size-11"
                  onClick={() =>
                    setQuantity((q) =>
                      clamp(q + 1, product.checkout.minQuantity, product.checkout.maxQuantity)
                    )
                  }
                  aria-label="Increase quantity"
                >
                  +
                </Button>
              </div>
              <FieldDescription>
                Choose {product.checkout.minQuantity}–
                {product.checkout.maxQuantity} units. You can also adjust this in
                Stripe Checkout.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel>Shipping method</FieldLabel>
              <RadioGroup
                value={shippingMethodId}
                onValueChange={(value) => {
                  if (value) setShippingMethodId(value as ShippingMethodId);
                }}
                className="gap-3"
              >
                {product.checkout.shippingMethods.map((method) => (
                  <label
                    key={method.id}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-lg border border-border p-4 transition",
                      shippingMethodId === method.id &&
                        "border-brand bg-brand/5"
                    )}
                  >
                    <RadioGroupItem value={method.id} className="mt-1" />
                    <span className="flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-medium text-foreground">
                          {method.name}
                        </span>
                        <span className="text-sm font-semibold">
                          {method.priceDisplay}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {method.description}
                      </span>
                    </span>
                  </label>
                ))}
              </RadioGroup>
            </Field>
          </FieldGroup>
        </FieldSet>

        {preorder.enabled ? (
          <Field
            data-invalid={!!fieldErrors["preorderAcknowledged"] || undefined}
          >
            <label
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-lg border border-brand/30 bg-brand/5 p-4 transition",
                fieldErrors["preorderAcknowledged"] &&
                  "border-destructive/50 bg-destructive/5"
              )}
            >
              <Checkbox
                checked={preorderAcknowledged}
                onCheckedChange={(checked) => setPreorderAcknowledged(checked)}
                aria-invalid={!!fieldErrors["preorderAcknowledged"]}
                className="mt-0.5"
              />
              <span className="text-sm leading-relaxed text-foreground">
                {preorderAcknowledgementText()}
              </span>
            </label>
            {fieldErrors["preorderAcknowledged"] ? (
              <FieldError>{fieldErrors["preorderAcknowledged"]}</FieldError>
            ) : null}
          </Field>
        ) : null}

        {formError ? (
          <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {formError}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={isPending}
          className="label-caps h-13 w-full rounded-lg text-base"
        >
          {isPending ? "Redirecting to Stripe…" : "Continue to secure payment"}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          You’ll complete card payment on Stripe Checkout. We never store card
          details on this site.
        </p>
      </form>

      <aside className="order-1 h-fit rounded-lg border border-border bg-card p-6 lg:sticky lg:top-8 lg:order-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="headline text-xl">Order summary</h2>
          <PreorderNotice variant="badge" />
        </div>

        <div className="mt-6 flex gap-4">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-background">
            <Image
              key={variant.image.src}
              src={variant.image.src}
              alt={variant.image.alt}
              fill
              className="animate-fade-in object-contain p-1.5"
              sizes="80px"
            />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-foreground">
              {product.brand} {product.name}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              SKU {product.sku} · {variant.name} · Qty {quantity}
            </p>
            <p className="mt-2 text-sm font-medium">
              {formatMoney(product.price)} each
            </p>
          </div>
        </div>

        <Separator className="my-5" />

        <dl className="space-y-3 text-sm">
          {summaryRows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="font-medium text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>

        <Separator className="my-5" />

        <div className="flex items-baseline justify-between gap-4">
          <p className="text-base font-semibold">Total</p>
          <p className="headline text-2xl">{formatMoney(total)}</p>
        </div>

        <PreorderNotice variant="panel" className="mt-6" />

        <ul className="mt-5 space-y-2 text-xs leading-relaxed text-muted-foreground">
          {product.shippingNotes.slice(0, 3).map((note) => (
            <li key={note}>• {note}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
