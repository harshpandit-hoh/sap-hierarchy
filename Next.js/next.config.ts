import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: '/sap-hierarchy',
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
