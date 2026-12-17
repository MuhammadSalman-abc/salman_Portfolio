import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  agentRules: false,
  reactStrictMode: true,
  turbopack: {
    root: path.resolve(appRoot, "../.."),
    resolveAlias: {
      "@workspace/ui": "../../packages/ui/dist/index.js"
    }
  },
  transpilePackages: ["@workspace/ui"],
  typedRoutes: true
};

export default nextConfig;
