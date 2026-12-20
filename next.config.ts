import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 95 is for project screenshots, where small UI text blurs at the default 75.
  images: { qualities: [75, 95] },
};

export default nextConfig;
