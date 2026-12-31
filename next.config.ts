import type { NextConfig } from "next";
import { validateEnv } from "./src/env";

// Next.js loads .env files before this config, so dev and build fail early.
validateEnv();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
