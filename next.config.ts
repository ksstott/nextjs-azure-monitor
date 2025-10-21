import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  experimental: {
    serverMinification: false,
    turbopackMinify: false,
  }
};

export default nextConfig;
