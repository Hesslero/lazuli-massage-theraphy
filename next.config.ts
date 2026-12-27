import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  images: { qualities: [75, 90] },
  // cacheComponents and partialPrefetching are off: Cloudflare Workers (OpenNext)
  // does not support Cache Components yet and the page hangs with them on.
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

// Lets `next dev` use the Cloudflare bindings (images, assets) locally.
initOpenNextCloudflareForDev();
