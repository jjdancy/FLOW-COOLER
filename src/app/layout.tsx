import type { Metadata } from "next";
import { Anton, Inter_Tight } from "next/font/google";
import { product } from "@/data/product";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    // Every claim traces to a spec: capacity and iceRetention.
    default: `${product.brand} | ${product.capacity} ${product.name} with 5-Day Ice Retention`,
    template: `%s · ${product.brand}`,
  },
  description: product.description,
  applicationName: product.brand,
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: `${product.brand} ${product.name}`,
    description: product.tagline,
    siteName: product.brand,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${product.brand} ${product.name}`,
    description: product.tagline,
  },
  verification: {
    // Set GOOGLE_SITE_VERIFICATION in Vercel to the code Search Console gives
    // for the HTML-tag method. Unneeded if the domain is verified by DNS.
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${anton.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
