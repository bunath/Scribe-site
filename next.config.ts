import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/+$/, "") || "";
const staticExport = process.env.STATIC_EXPORT !== "false";

const nextConfig: NextConfig = {
  ...(staticExport && { output: "export", basePath }),
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
