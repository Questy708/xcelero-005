import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    ".space-z.ai",
    "preview-chat-f41a70f0-5763-4315-9b52-94b000d31f3d.space-z.ai",
  ],
};

export default nextConfig;
