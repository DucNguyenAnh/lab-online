import type { NextConfig } from "next";

// When built inside GitHub Actions for GitHub Pages, the site is served from
// https://<user>.github.io/<repo>/ — not the domain root — so every asset and
// link needs that repo name prefixed. Locally (and on a real server) there's
// no prefix.
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath = process.env.GITHUB_ACTIONS === "true" && repoName ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
};

export default nextConfig;
