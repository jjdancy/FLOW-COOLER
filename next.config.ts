import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      { source: "/preorder", destination: "/policies#preorder", permanent: true },
      { source: "/shipping", destination: "/policies#shipping", permanent: true },
      { source: "/returns", destination: "/policies#returns", permanent: true },
      { source: "/privacy", destination: "/policies#privacy", permanent: true },
      { source: "/terms", destination: "/policies#terms", permanent: true },
    ];
  },
};

export default nextConfig;
