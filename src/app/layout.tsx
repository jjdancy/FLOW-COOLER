import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { product } from "@/data/product";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${product.brand} ${product.name} | Premium Outdoor Speaker Cooler`,
    template: `%s · ${product.brand}`,
  },
  description: product.description,
  openGraph: {
    title: `${product.brand} ${product.name}`,
    description: product.tagline,
    type: "website",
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
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
