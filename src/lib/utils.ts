export { cn } from "cn";

export function formatIndex(value: number): string {
  return String(value).padStart(2, "0");
}

export function toAbsoluteUrl(siteUrl: string, path = "/"): string {
  const base = siteUrl.replace(/\/+$/, "");

  if (!path || path === "/") {
    return `${base}/`;
  }

  return `${base}/${path.replace(/^\/+/, "")}`;
}
