import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: { optimizePackageImports: ["lucide-react", "@heroui/react", "framer-motion"] },
};

export default nextConfig;
