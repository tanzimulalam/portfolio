/**
 * Where the app is mounted.
 *
 * It normally serves from the root of its own domain. The github.io fallback
 * serves it from /portfolio, and anything written as a root-absolute path,
 * routes and `/media/...` alike, resolves against the origin rather than the
 * app and 404s.
 *
 * Keyed on the path rather than the hostname so the subpath case is reachable
 * from any origin, including a local server, and can therefore be tested.
 */
export const REPO_BASE = "/portfolio";

export const BASE_PATH =
  typeof window !== "undefined" &&
  (window.location.pathname === REPO_BASE ||
    window.location.pathname.startsWith(REPO_BASE + "/"))
    ? REPO_BASE
    : "";

/** Resolve a root-absolute asset path against wherever the app is mounted. */
export function asset(path) {
  if (!path || !path.startsWith("/")) return path;
  return BASE_PATH + path;
}
