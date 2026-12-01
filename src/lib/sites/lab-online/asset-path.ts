// Mirrors next.config.ts's basePath logic so plain <img src> references to
// files in public/ resolve correctly both in local dev (no prefix) and on
// GitHub Pages (served under /<repo-name>/). next/link and next/image
// handle this automatically; a raw <img> tag does not, so lesson images use
// this helper instead.
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath = process.env.GITHUB_ACTIONS === "true" && repoName ? `/${repoName}` : "";

export function assetPath(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
