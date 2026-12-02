// The site is served from the custom domain root (see public/CNAME and
// next.config.ts), so no basePath prefix is needed. Kept as a helper (rather
// than inlining `<img src="/...">`) so call sites don't need to change if a
// basePath is ever reintroduced.
export function assetPath(path: string): string {
  return path.startsWith("/") ? path : `/${path}`;
}
