import type { Metadata } from "next";

import { ANNIVERSARY_SHORT, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import { absoluteUrl, createMetadata } from "@/lib/seo";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Muhammad Ali Jinnah | ${ANNIVERSARY_SHORT}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Muhammad Ali Jinnah",
    "Quaid-e-Azam",
    "Pakistan Movement",
    "150 years",
    "1876–2026",
    "Pakistan history",
    "digital museum",
    "historical archive",
  ],
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Muhammad Ali Jinnah | ${ANNIVERSARY_SHORT}`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Muhammad Ali Jinnah | ${ANNIVERSARY_SHORT}`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const PAGE_METADATA = {
  biography: {
    path: "/biography",
    title: "Biography",
    description:
      "The life of Muhammad Ali Jinnah, from his birth in Karachi in 1876 to his death in 1948, explored through source-based historical chapters.",
  },
  timeline: {
    path: "/timeline",
    title: "Historical Timeline",
    description:
      "Explore the milestones of Muhammad Ali Jinnah's life and the Pakistan Movement from 1876 to 1948, with dates, context, and sources.",
  },
  "pakistan-movement": {
    path: "/pakistan-movement",
    title: "The Pakistan Movement",
    description:
      "The political struggle, resolutions, and leadership that led to the creation of Pakistan in 1947, traced through primary sources.",
  },
  speeches: {
    path: "/speeches",
    title: "Speeches",
    description:
      "A verified archive of Muhammad Ali Jinnah's speeches with historical background, transcripts, language notes, and original sources.",
  },
  vision: {
    path: "/vision",
    title: "Vision & Quotations",
    description:
      "The principles and attributed quotations of Muhammad Ali Jinnah, each traced to its original speech, document, or credible source.",
  },
  museum: {
    path: "/museum",
    title: "Digital Museum",
    description:
      "Photographs, letters, newspapers, and political documents from the life of Muhammad Ali Jinnah, presented with archival credits.",
  },
  "interactive-map": {
    path: "/interactive-map",
    title: "Interactive Historical Map",
    description:
      "Explore the cities central to the life of Muhammad Ali Jinnah and the Pakistan Movement, with historical context and sources.",
  },
  legacy: {
    path: "/legacy",
    title: "Legacy",
    description:
      "The enduring influence of Muhammad Ali Jinnah's life, leadership, and vision in Pakistan and beyond.",
  },
  "family-tree": {
    path: "/family-tree",
    title: "Family Tree",
    description:
      "Explore the family of Muhammad Ali Jinnah, from his parents and seven siblings to his daughter Dina Wadia and his great-grandsons, with source notes.",
  },
  sources: {
    path: "/sources",
    title: "Sources & Research Notes",
    description:
      "The source registry, references, research notes, and image credits behind THE LEGACY.",
  },
} as const satisfies Record<string, { path: string; title: string; description: string }>;

export type PageMetadataKey = keyof typeof PAGE_METADATA;

export function getPageMetadata(key: PageMetadataKey): Metadata {
  const entry = PAGE_METADATA[key];

  return createMetadata({
    title: entry.title,
    description: entry.description,
    path: entry.path,
  });
}
