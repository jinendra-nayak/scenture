import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // product photos are served from /public/products (already web-optimised); allow the two qualities we use
    qualities: [75, 82],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    // pin the project root so a stray lockfile in a parent folder is not picked up
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
