import path from "node:path";
import type { NextConfig } from "next";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const isStaticExport =
  process.env.STATIC_EXPORT === "1" || process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
