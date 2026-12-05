import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site into `out/` so it can be hosted on GitHub Pages.
  output: "export",
  // GitHub Pages has no image optimization server; serve images as-is.
  images: {
    unoptimized: true,
  },
  // Hide the Next.js "N" badge that floats over the page during `next dev`.
  devIndicators: false,
  // Cache Components and Partial Prefetching are not supported with static exports.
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
