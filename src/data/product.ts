export const product = {
  brand: "FLOW COOLER",
  manufacturer: "AHIC",
  name: "Speaker Cooler",
  model: "RH35",
  sku: "AHIC-RH35",
  logo: {
    src: "/images/logo-flow-cooler.png",
    alt: "FLOW COOLER logo",
  },
  tagline: "Cold for days. Sound that travels.",
  description:
    "A premium outdoor speaker cooler built for multi-day ice retention, waterproof durability, and onboard entertainment, from camping trips to BBQs and garden gatherings.",
  // Display copy for the statement block. Every claim here traces to a spec
  // below: iceRetention, capacity, features, and the waterproof shell.
  manifesto:
    "Up to five days of ice. Thirty-five litres. Two speakers. One box you can leave out in the rain.",
  price: 34900, // cents (USD $349.00)
  currency: "usd",
  currencySymbol: "$",
  priceDisplay: "$349",
  compareAtPriceDisplay: "$450",
  moq: 1,
  oemOdm: true,
  basedIn: "Australia",
  shipsFrom: "Australia",
  certificate: "ISO9001",
  weight: {
    lb: "26.4 lbs",
    kg: "12 kg",
  },
  capacity: "35L",
  sizeOptions: ["35L", "45L", "65L"] as const,
  iceRetention: "Up to 5.0 days",
  materials: {
    general: ["PE", "PU"],
    inner: "PU",
    outer: "Food grade LLDPE",
  },
  features: ["Waterproof", "Insulated", "Built-in dual speakers"],
  colors: ["White", "Blue"] as const,
  variants: [
    {
      id: "white",
      name: "White",
      swatch: "#F5F6F7",
      image: {
        src: "/images/product-front-black.png",
        alt: "White FLOW COOLER Speaker Cooler on black background",
      },
    },
    {
      id: "blue",
      name: "Blue",
      swatch: "#2563EB",
      image: {
        src: "/images/product-front-blue.png",
        alt: "Blue FLOW COOLER Speaker Cooler on black background",
      },
    },
  ] as const,
  uses: [
    "Cans",
    "Food",
    "Wine",
    "Travel",
    "Hunting",
    "Hospital",
    "Garden",
    "Fruit",
    "Multifunction",
  ] as const,
  dimensions: {
    inner: "L45.5 × W29.8 × H30.4 cm",
    outer: "L59 × W42 × H41.6 cm",
  },
  images: [
    {
      src: "/images/product-front-black.png",
      alt: "FLOW COOLER Speaker Cooler on black background",
      label: "Studio",
      fit: "contain" as const,
    },
    {
      src: "/images/product-front-white.png",
      alt: "FLOW COOLER Speaker Cooler on white background",
      label: "Front",
      fit: "contain" as const,
    },
    {
      src: "/images/lifestyle-picnic.png",
      alt: "White and blue FLOW COOLER speaker coolers with picnic lifestyle",
      label: "Colors",
      fit: "cover" as const,
    },
    {
      src: "/images/lifestyle-sports.png",
      alt: "FLOW COOLER speaker coolers on a basketball court",
      label: "Sports",
      fit: "cover" as const,
    },
    {
      src: "/images/lifestyle-bbq.png",
      alt: "FLOW COOLER speaker coolers at an outdoor BBQ",
      label: "BBQ",
      fit: "cover" as const,
    },
  ],
  trustBadges: [
    "ISO9001 certified",
    "Food-grade LLDPE shell",
    "OEM / ODM available",
  ],
  stats: [
    { value: "5 days", label: "Ice retention" },
    { value: "35L", label: "Capacity" },
    { value: "Waterproof", label: "Shell" },
    { value: "Insulated", label: "Core" },
    { value: "Dual speakers", label: "Built-in audio" },
    { value: "1–10", label: "Order qty" },
  ],
  benefits: [
    {
      title: "Ice that lasts the trip",
      description:
        "High-density insulation keeps contents cold for up to 5.0 days across camping, travel, and outdoor events.",
      icon: "snowflake" as const,
    },
    {
      title: "Dual-speaker sound system",
      description:
        "Twin front speakers and a digital control panel turn the cooler into your outdoor soundtrack.",
      icon: "speaker" as const,
    },
    {
      title: "Waterproof outdoor armor",
      description:
        "Food-grade LLDPE outer shell and sealed construction handle spray, sand, and sudden weather.",
      icon: "shield" as const,
    },
    {
      title: "Portable, crew-ready capacity",
      description:
        "35L of space at 12 kg, sized for cans, food, wine, fruit, and weekend haul-outs.",
      icon: "pack" as const,
    },
  ],
  featureCallouts: [
    {
      title: "Built-in dual speaker system",
      description:
        "Two front-facing speakers with digital EQ display and playback controls. Playlists at the campsite, court, or BBQ.",
    },
    {
      title: "Multi-day insulation",
      description:
        "PU inner lining engineered for ice retention up to 5.0 days in real outdoor conditions.",
    },
    {
      title: "Waterproof hard shell",
      description:
        "Food-grade LLDPE exterior shrugs off wet decks, dusty trails, and messy setups.",
    },
    {
      title: "Secure T-latches & carry design",
      description:
        "Heavy-duty rubber latches and molded handles built for loading, hauling, and staging.",
    },
    {
      title: "Two color finishes",
      description:
        "Available in white and blue. Those are the only color options.",
    },
  ],
  specs: [
    { label: "Brand", value: "AHIC" },
    { label: "Product line", value: "FLOW COOLER" },
    { label: "Model", value: "RH35 Speaker Cooler" },
    { label: "SKU", value: "AHIC-RH35" },
    { label: "Capacity", value: "35L" },
    { label: "Size options", value: "35L / 45L / 65L" },
    { label: "Ice detention time", value: "Up to 5.0 days" },
    { label: "Weight", value: "26.4 lbs / 12 kg" },
    { label: "Material", value: "PE, PU" },
    { label: "Inner material", value: "PU" },
    { label: "Outer material", value: "Food grade LLDPE" },
    { label: "Inner size", value: "L45.5 × W29.8 × H30.4 cm" },
    { label: "Outer size", value: "L59 × W42 × H41.6 cm" },
    { label: "Feature", value: "Waterproof, insulated" },
    { label: "Audio", value: "Built-in dual speakers + control panel" },
    { label: "Colors", value: "White, Blue" },
    {
      label: "Use",
      value:
        "Cans, Food, Wine, Travel, Hunting, Hospital, Garden, Fruit, Multifunction",
    },
    { label: "Application", value: "Outdoor travel, hiking, camping" },
    { label: "Certificate", value: "ISO9001" },
    { label: "Order quantity", value: "1–10 units" },
    { label: "OEM / ODM", value: "Customized service accepted" },
  ],
  useCases: [
    {
      title: "Sports",
      description: "Court-side cold storage and sound for game day.",
      image: "/images/lifestyle-sports.png",
      imageAlt: "FLOW COOLER units on a basketball court",
    },
    {
      title: "BBQ",
      description: "Keep drinks iced while the playlist stays loud.",
      image: "/images/lifestyle-bbq.png",
      imageAlt: "FLOW COOLER units at a backyard BBQ",
    },
    {
      title: "Picnic & garden",
      description: "White or blue, built for park days and backyard hangs.",
      image: "/images/lifestyle-picnic.png",
      imageAlt: "FLOW COOLER white and blue models with picnic scene",
    },
    {
      title: "Camping",
      description: "Multi-day ice retention for trail and campsite crews.",
    },
    {
      title: "Travel",
      description: "Road-trip ready volume that survives the miles.",
    },
    {
      title: "Hunting",
      description: "Rugged cooler for field days and camp kitchens.",
    },
    {
      title: "Hiking staging",
      description: "Stock trailheads and cabin weekends with ease.",
    },
    {
      title: "Multifunction",
      description: "Cans, food, wine, fruit: everyday outdoor haul.",
    },
  ],
  applications: ["Outdoor travel", "Hiking", "Camping"],
  faqs: [
    {
      question: "How long does ice last in the Flow Cooler?",
      answer:
        "Ice detention time is up to 5.0 days. Results vary with ambient temperature, lid openings, and starting ice volume.",
    },
    {
      question: "Is the cooler waterproof?",
      answer:
        "Yes. Key attributes include waterproof and insulated construction designed for outdoor wet conditions.",
    },
    {
      question: "What colors are available?",
      answer:
        "White and blue only. Those are the only color options for the Flow Cooler.",
    },
    {
      question: "What size options are available?",
      answer:
        "The Flow Cooler (model RH35) is the 35L size. Related size options include 35L, 45L, and 65L. Contact us if you need an alternate capacity.",
    },
    {
      question: "What is the minimum order quantity?",
      answer:
        "You can order from 1 unit up to 10 units per checkout. Need more for wholesale? Contact sales.",
    },
    {
      question: "Do you support OEM or ODM customization?",
      answer:
        "Yes. Customized OEM/ODM service is accepted for branding and packaging. Color options remain white and blue only.",
    },
    {
      question: "Where does it ship from?",
      answer:
        "We're based in Australia and ship from Australia. Delivery times depend on your destination and the shipping method selected at checkout.",
    },
  ],
  shippingNotes: [
    "Ships from Australia in protective packaging suitable for hard-sided coolers.",
    "Standard and expedited shipping options available at checkout.",
    "Wholesale / multi-unit orders may qualify for freight arrangements. Contact support.",
    "Delivery estimates are calculated after address confirmation.",
  ],
  checkout: {
    minQuantity: 1,
    maxQuantity: 10,
    defaultQuantity: 1,
    taxRate: 0,
    taxLabel: "Tax (estimated at checkout)",
    shippingMethods: [
      {
        id: "standard",
        name: "Standard Shipping",
        description: "5–10 business days",
        price: 2900,
        priceDisplay: "$29",
      },
      {
        id: "express",
        name: "Express Shipping",
        description: "2–5 business days",
        price: 5900,
        priceDisplay: "$59",
      },
      {
        id: "freight",
        name: "Freight / Wholesale",
        description: "Best for bulk, quoted after order",
        price: 0,
        priceDisplay: "Quoted",
      },
    ],
    successPath: "/success",
    cancelPath: "/cancel",
  },
  supportEmail: "Flowspeakercooler@gmail.com",
  salesEmail: "Flowspeakercooler@gmail.com",
  ctas: {
    buyNow: { label: "Buy Now", href: "/checkout" },
    viewSpecs: { label: "View Specs", href: "#specs" },
    wholesale: {
      label: "Wholesale Inquiry",
      href: "mailto:Flowspeakercooler@gmail.com?subject=Flow%20Cooler%20Wholesale%20Inquiry",
    },
  },
} as const;

export type Product = typeof product;
export type ShippingMethodId =
  (typeof product.checkout.shippingMethods)[number]["id"];
export type ProductVariant = (typeof product.variants)[number];
export type ColorId = ProductVariant["id"];

export function getVariant(colorId: string | undefined | null): ProductVariant {
  return (
    product.variants.find((variant) => variant.id === colorId) ??
    product.variants[0]
  );
}

export function formatMoney(
  cents: number,
  currency = product.currency
): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(cents / 100);
}

export type PreorderChargeMode = "now" | "on_ship";

export type PreorderFaq = { question: string; answer: string };

export type PreorderConfig = {
  /**
   * Master switch. Flip to false the day stock lands and every pre-order
   * badge, notice, and checkout disclosure disappears with it.
   */
  enabled: boolean;
  /** Short label for badges and pills. */
  badge: string;
  /** Button label that replaces "Buy Now" while pre-orders are open. */
  ctaLabel: string;
  /**
   * "now" charges the full amount when the customer orders. This is the
   * normal pre-order model and what the site ships with.
   *
   * "on_ship" only places a hold on the card and captures it when the unit
   * ships. Card authorizations expire after about 7 days, so only use this
   * if you can ship inside a week — otherwise the hold lapses and the sale
   * is lost.
   */
  chargeMode: PreorderChargeMode;
  /** ISO date (YYYY-MM-DD) you expect to start shipping. Drives structured data. */
  estimatedShipDate: string;
  /** How that date is written for customers. */
  estimatedShipDisplay: string;
  /** One-liner shown next to prices and buy buttons. */
  shipNote: string;
  /** Fuller explanation for the checkout page and confirmation email/screen. */
  summary: string;
  /** Terms shown at checkout and on the policies page. */
  terms: string[];
  /** Days after ordering that a customer can cancel for a full refund. */
  cancellationWindowDays: number;
  /** FAQ entries added to the landing page while pre-orders are open. */
  faqs: PreorderFaq[];
};

/**
 * Pre-order settings.
 *
 * Sells units before stock is on hand: the customer pays through the same
 * Stripe Checkout flow, and the order is tagged as a pre-order so
 * fulfillment can tell it apart from an in-stock sale.
 *
 * BEFORE GOING LIVE, replace `estimatedShipDate` and the display strings
 * below with the real date you can ship by. Taking payment for goods you
 * have not shipped yet obliges you — under Australian Consumer Law, and the
 * FTC Mail Order Rule for US buyers — to give a specific, good-faith
 * shipping estimate and to let the customer cancel for a refund if it slips.
 * The copy here assumes you honour both.
 */
export const preorder: PreorderConfig = {
  enabled: true,
  badge: "Pre-order",
  ctaLabel: "Pre-order Now",
  chargeMode: "now",
  // PLACEHOLDER — set to your real first-ship date before launch.
  estimatedShipDate: "2026-10-15",
  estimatedShipDisplay: "October 15, 2026",
  shipNote: "Pre-order now, ships October 15, 2026",
  summary:
    "This is a pre-order: you are reserving a unit from our next production run. We ship from Australia starting October 15, 2026, in the order pre-orders were placed.",
  terms: [
    "Estimated first shipment is October 15, 2026. Pre-orders ship in the order they were placed.",
    "Cancel any time before your unit ships for a full refund, no questions asked.",
    "If the ship date slips by more than 30 days, we will email you and you can keep waiting or take a full refund.",
    "Pre-order pricing is locked at the price you paid, even if the retail price rises before shipping.",
  ],
  cancellationWindowDays: 30,
  faqs: [
    {
      question: "When will my pre-order ship?",
      answer:
        "We expect to start shipping October 15, 2026. Pre-orders ship in the order they were placed, from Australia. You will get an email with tracking as soon as your unit leaves the warehouse.",
    },
    {
      question: "When am I charged for a pre-order?",
      answer:
        "Your card is charged in full at checkout, which is what reserves your unit and locks in your price. You are not charged again when it ships.",
    },
    {
      question: "Can I cancel a pre-order?",
      answer:
        "Yes. Email us any time before your unit ships and we will refund you in full through Stripe, typically within 5–10 business days. If our ship date slips by more than 30 days we will contact you and you can cancel then too.",
    },
  ],
};

/**
 * Label for every buy button on the site. Pre-order copy takes over
 * automatically while `preorder.enabled` is true.
 */
export const buyCtaLabel: string = preorder.enabled
  ? preorder.ctaLabel
  : product.ctas.buyNow.label;

/**
 * When the customer's card is actually charged, phrased for customers.
 *
 * Derived from `chargeMode` rather than written by hand so the promise on the
 * page always matches what the Stripe session does.
 */
export function preorderChargeLine(): string {
  return preorder.chargeMode === "on_ship"
    ? "Your card is authorized today and only charged when your unit ships."
    : "Your card is charged in full today, when you place the pre-order, not when the unit ships.";
}

/** Text of the disclosure the customer must agree to before paying. */
export function preorderAcknowledgementText(): string {
  return preorder.chargeMode === "on_ship"
    ? `I understand this is a pre-order, that my card is authorized today, and that it is charged when my unit ships on or around ${preorder.estimatedShipDisplay}.`
    : `I understand this is a pre-order, that my card is charged today, and that my unit ships on or around ${preorder.estimatedShipDisplay}.`;
}

/** Every pre-order term shown to the customer, charge timing first. */
export function preorderTerms(): string[] {
  return [preorderChargeLine(), ...preorder.terms];
}

/** FAQ entries for the landing page, with pre-order questions first. */
export function faqEntries(): readonly PreorderFaq[] {
  return preorder.enabled ? [...preorder.faqs, ...product.faqs] : product.faqs;
}
