import { describe, expect, it } from "vitest";

import { NAV_LINKS, SITE_URL } from "@/lib/constants";
import { getPageMetadata, PAGE_METADATA } from "@/lib/metadata";
import { absoluteUrl, createMetadata } from "@/lib/seo";

describe("absoluteUrl", () => {
  it("builds URLs from the configured site URL", () => {
    expect(absoluteUrl("/")).toBe(`${SITE_URL}/`);
    expect(absoluteUrl("/biography")).toBe(`${SITE_URL}/biography`);
  });
});

describe("createMetadata", () => {
  it("creates canonical, Open Graph, and Twitter metadata", () => {
    const metadata = createMetadata({
      title: "Test Page",
      description: "A test description.",
      path: "/test-page",
    });

    expect(metadata.title).toBe("Test Page");
    expect(metadata.description).toBe("A test description.");
    expect(metadata.alternates?.canonical).toBe(absoluteUrl("/test-page"));

    const openGraph = metadata.openGraph as {
      title?: string;
      url?: string;
      siteName?: string;
      type?: string;
    };

    expect(openGraph.title).toBe("Test Page | THE LEGACY");
    expect(openGraph.url).toBe(absoluteUrl("/test-page"));
    expect(openGraph.siteName).toBe("THE LEGACY");
    expect(openGraph.type).toBe("website");

    const twitter = metadata.twitter as { card?: string; title?: string };
    expect(twitter.card).toBe("summary_large_image");
    expect(twitter.title).toBe("Test Page | THE LEGACY");
    expect(metadata.robots).toBeUndefined();
  });

  it("supports noindex robots directives", () => {
    const metadata = createMetadata({
      title: "Hidden Page",
      description: "Not indexed.",
      path: "/hidden",
      noIndex: true,
    });

    expect(metadata.robots).toEqual({ index: false, follow: false });
  });
});

describe("page metadata registry", () => {
  it("maps every metadata entry to a navigation route", () => {
    const navHrefs = new Set<string>(NAV_LINKS.map((link) => link.href));

    for (const entry of Object.values(PAGE_METADATA)) {
      expect(entry.path.startsWith("/")).toBe(true);
      expect(entry.title.length).toBeGreaterThan(0);
      expect(entry.description.length).toBeGreaterThan(20);
      expect(navHrefs.has(entry.path)).toBe(true);
    }
  });

  it("returns per-page metadata with a canonical URL", () => {
    const metadata = getPageMetadata("timeline");

    expect(metadata.title).toBe("Historical Timeline");
    expect(metadata.alternates?.canonical).toBe(absoluteUrl("/timeline"));
  });
});
