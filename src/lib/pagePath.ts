// Only page paths use directory URLs. Keep search parameters and fragments intact.
export function pagePath(value: string): string {
  const [pathname] = value.split(/[?#]/, 1);
  if (!pathname.startsWith("/") || pathname.startsWith("//") || /\.[^/]+$/.test(pathname)) return value;
  return pathname.replace(/\/+$/, "") + "/" + value.slice(pathname.length);
}
