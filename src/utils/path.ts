const BASE_PATH = "/taj-sport";

export function publicPath(path: string): string {
  if (!path) return "";

  if (path.startsWith("http")) return path;

  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}