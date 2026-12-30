import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  cacheComponents: false,
  partialPrefetching: false,
  reactStrictMode: true,
  trailingSlash: true,
  devIndicators: false,
  agentRules: false,
  pageExtensions: ["ts", "tsx", "md"],
  images: {
    unoptimized: true,
  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error", "warn"],
          }
        : false,
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
