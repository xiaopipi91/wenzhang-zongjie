import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 允许粘贴大图片（base64），增大请求体限制
  serverExternalPackages: [],
};

export default nextConfig;
