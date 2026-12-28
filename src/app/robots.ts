import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Checkout, success and cancel pages stay crawlable so Google can read their
// noindex tag; blocking them here would hide that tag.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
