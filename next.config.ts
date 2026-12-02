import type { NextConfig } from "next";

// Only this project's images on Sanity's CDN may be optimised by next/image.
const sanityImages = `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "_"}/${process.env.NEXT_PUBLIC_SANITY_DATASET || "production"}/**`;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: sanityImages, search: "" }],
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
