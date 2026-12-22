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
    return [{ source: "/services", destination: "/digital-marketing-services", permanent: true }];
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
