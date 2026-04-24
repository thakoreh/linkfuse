import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // GitHub Pages serves from /linkfuse subdirectory
  basePath: "/linkfuse",
  assetPrefix: "/linkfuse/",
};

export default nextConfig;
