import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  images: {
    // Every quality an <Image> asks for must be listed (required since Next.js 16).
    qualities: [75, 82, 84, 85],
  },
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/services", destination: "/digital-marketing-services", permanent: true },
      // The electrical overview was split into one page per service.
      { source: "/electrical-services", destination: "/electrical-contracting", permanent: true },
      { source: "/electrical-services/:slug", destination: "/:slug", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
