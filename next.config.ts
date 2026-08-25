import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps the dev overlay out of hero screenshots; no effect on production.
  devIndicators: false,
};

export default nextConfig;
