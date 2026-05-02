import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/linkfuse",
  assetPrefix: "/linkfuse/",
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
