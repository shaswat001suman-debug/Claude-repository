import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimise images — add allowed external image domains here when needed
  images: {
    formats: ["image/avif", "image/webp"],
    // remotePatterns: [{ protocol: "https", hostname: "your-cdn.com" }],
  },
  // Enforce trailing slash consistency
  trailingSlash: false,
};

export default nextConfig;
