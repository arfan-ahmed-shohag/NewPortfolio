import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [new URL("https://res.cloudinary.com/dwduymu1l/image/upload/**")],
  },
  experimental: {
    // Vercel restores the previous build's cache, and Turbopack then served the old
    // globals.css with the new pages. Builds start clean instead (about 10s here).
    turbopackFileSystemCacheForBuild: false,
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
