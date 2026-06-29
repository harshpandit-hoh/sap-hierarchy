import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: '/sap-hierarchy-prod',
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
