import type { MetadataRoute } from "next";

import { PAGE_METADATA, type PageMetadataKey } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/seo";

const priorities: Record<PageMetadataKey, number> = {
  biography: 0.9,
  timeline: 0.8,
  "pakistan-movement": 0.8,
  speeches: 0.8,
  vision: 0.7,
  museum: 0.7,
  "interactive-map": 0.7,
  legacy: 0.7,
  "family-tree": 0.7,
  sources: 0.5,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pageEntries = (Object.keys(PAGE_METADATA) as PageMetadataKey[]).map((key) => ({
    url: absoluteUrl(PAGE_METADATA[key].path),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: priorities[key],
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...pageEntries,
  ];
}
