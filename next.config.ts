import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: { qualities: [75, 85, 90] },
};
export default config;
