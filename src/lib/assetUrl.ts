/**
 * Prefixes static `public/` asset URLs (`/images/...`, `/skills/...`, `/templates/...`,
 * `/practice/...`, `/examples/...`) with `NEXT_PUBLIC_BASE_PATH` when deployed under a
 * GitHub Pages project subpath (e.g. `/agentic-class`). On Vercel or a custom domain,
 * `BASE_PATH` is empty and paths pass through unchanged.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
  /\/+$/,
  ""
);

export function assetUrl(path: string): string {
  if (!path || !path.startsWith("/") || !BASE_PATH) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}
