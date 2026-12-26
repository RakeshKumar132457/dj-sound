/**
 * Prepends NEXT_PUBLIC_BASE_PATH for static subpath deployments (e.g. GitHub Pages).
 * Locally (when unset), returns the root-relative path unchanged.
 */
export function withBasePath(
  path: string,
  basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
): string {
  if (!path.startsWith("/") || !basePath) {
    return path;
  }
  const normalizedBase = basePath.endsWith("/")
    ? basePath.slice(0, -1)
    : basePath;
  if (path.startsWith(`${normalizedBase}/`)) {
    return path;
  }
  return `${normalizedBase}${path}`;
}
