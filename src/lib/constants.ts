export const SITE_NAME = "THE LEGACY";
export const SITE_TITLE = "THE LEGACY — Muhammad Ali Jinnah";
export const SITE_TAGLINE = "One Man. One Vision. One Nation.";
export const SITE_DESCRIPTION =
  "An immersive digital historical experience commemorating the life, leadership, and legacy of Muhammad Ali Jinnah (1876–1948) on his 150th birth anniversary.";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/+$/,
  "",
);

export const LIFE_YEARS = "1876–1948";
export const ANNIVERSARY_SHORT = "1876–2026";
export const ANNIVERSARY_LABEL = "1876–2026 | 150 Years of Legacy";
export const ANNIVERSARY_YEAR = 2026;

export const NAV_LINKS = [
  { label: "Biography", shortLabel: "Biography", href: "/biography" },
  { label: "Timeline", shortLabel: "Timeline", href: "/timeline" },
  { label: "Pakistan Movement", shortLabel: "Movement", href: "/pakistan-movement" },
  { label: "Speeches", shortLabel: "Speeches", href: "/speeches" },
  { label: "Vision", shortLabel: "Vision", href: "/vision" },
  { label: "Museum", shortLabel: "Museum", href: "/museum" },
  { label: "Interactive Map", shortLabel: "Map", href: "/interactive-map" },
  { label: "Legacy", shortLabel: "Legacy", href: "/legacy" },
  { label: "Family Tree", shortLabel: "Family", href: "/family-tree" },
  { label: "Sources", shortLabel: "Sources", href: "/sources" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];
export type NavHref = NavLink["href"];

export const STATIC_ROUTES = ["/", ...NAV_LINKS.map((link) => link.href)] as const;
