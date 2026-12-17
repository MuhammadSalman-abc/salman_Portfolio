import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  reactStrictMode: true,
  transpilePackages: ["@workspace/ui"],
  typedRoutes: true
};

export default nextConfig;
