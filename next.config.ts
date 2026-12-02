import type { NextConfig } from "next";

// Served from the custom domain https://phamthituyetsuong.online/ (see
// public/CNAME) — the domain root, not a GitHub Pages user/repo subpath — so
// no basePath/assetPrefix is needed.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
