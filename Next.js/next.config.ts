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
// next.config.js
module.exports = {
  allowedDevOrigins: ['172.20.10.13'],
}

export default nextConfig;
