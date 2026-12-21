import { product } from "@/data/product";
import { absoluteUrl } from "@/lib/site";

/**
 * Structured data for the homepage: the business, the site, and the product
 * as a pre-order. Google reads this for product rich results.
 */
export function ProductJsonLd() {
  const brand = { "@type": "Brand", name: product.brand };
  const productName = `${product.brand} ${product.name}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": absoluteUrl("/#organization"),
        name: product.brand,
        url: absoluteUrl("/"),
        logo: absoluteUrl(product.logo.src),
        email: product.supportEmail,
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: product.brand,
        url: absoluteUrl("/"),
        publisher: { "@id": absoluteUrl("/#organization") },
      },
      {
        "@type": "Product",
        "@id": absoluteUrl("/#product"),
        name: productName,
        description: product.description,
        sku: product.sku,
        mpn: product.model,
        brand,
        image: product.images.map((image) => absoluteUrl(image.src)),
        color: product.colors.join(", "),
        material: product.materials.outer,
        weight: {
          "@type": "QuantitativeValue",
          value: 12,
          unitCode: "KGM",
        },
        offers: {
          "@type": "Offer",
          url: absoluteUrl("/"),
          price: (product.price / 100).toFixed(2),
          priceCurrency: product.currency.toUpperCase(),
          availability: "https://schema.org/PreOrder",
          availabilityStarts: product.presale.shipDate,
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@id": absoluteUrl("/#organization") },
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
