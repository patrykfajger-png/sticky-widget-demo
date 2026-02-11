import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/sticky-widget-demo',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
