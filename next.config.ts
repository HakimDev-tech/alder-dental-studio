import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  basePath: "/alder-dental-studio",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
