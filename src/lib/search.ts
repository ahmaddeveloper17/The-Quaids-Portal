import { JOURNEY_CHAPTERS } from "@/content/biography";
import { FAMILY_MEMBERS } from "@/content/family";
import { FULL_TIMELINE_EVENTS } from "@/content/full-timeline";
import { LEGACY_CHAPTERS } from "@/content/legacy";
import { MOVEMENT_CHAPTERS } from "@/content/movement";
import { MUSEUM_ARTIFACTS } from "@/content/museum";
import { HISTORICAL_PLACES } from "@/content/places";
import { QUOTATIONS } from "@/content/quotations";
import { SOURCES } from "@/content/sources";
import { SPEECHES } from "@/content/speeches";
import { NAV_LINKS, type NavHref } from "@/lib/constants";

export type SearchEntry = {
  id: string;
  title: string;
  category: string;
  description: string;
  href: string;
  keywords?: string;
};

const PAGE_SEARCH_META: Record<NavHref, { description: string; keywords: string }> = {
  "/biography": {
    description:
      "Follow Muhammad Ali Jinnah's life from his birth in Karachi and legal training in London to the founding of Pakistan.",
    keywords: "life story journey early years lawyer Lincoln's Inn Karachi London",
  },
  "/timeline": {
    description:
      "Explore the key dates and turning points of Jinnah's life and the struggle for Pakistan from 1876 to 1948.",
    keywords: "chronology dates history events milestones",
  },
  "/pakistan-movement": {
    description:
      "Discover how the All-India Muslim League and the demand for a separate Muslim homeland reshaped the subcontinent.",
    keywords: "Muslim League Lahore Resolution Fourteen Points partition independence",
  },
  "/speeches": {
    description:
      "Read verified excerpts and context from Jinnah's landmark addresses to Pakistan's first Constituent Assembly.",
    keywords: "addresses speeches quotations 11 August 1947 14 August 1947 Constituent Assembly",
  },
  "/vision": {
    description:
      "Explore the principles of equal citizenship, justice, unity, and welfare at the heart of Jinnah's political vision.",
    keywords: "principles quotations equality justice unity welfare",
  },
  "/museum": {
    description:
      "Browse photographs, newspapers, maps, and documents from the collection with full source credits.",
    keywords: "gallery artifacts collection photographs newspapers maps documents",
  },
  "/interactive-map": {
    description:
      "Locate Karachi, Bombay, London, Lahore, Dhaka, and other places that shaped Jinnah's life on an interactive map.",
    keywords: "places locations geography map cities Karachi Bombay London Lahore Dhaka",
  },
  "/legacy": {
    description:
      "Reflect on Jinnah's final year, his constitutional inheritance, and his enduring place in national memory.",
    keywords: "after independence final year Mazar-e-Quaid mausoleum national memory",
  },
  "/family-tree": {
    description:
      "Explore Jinnah's parents, seven siblings, both wives, daughter Dina Wadia, and later descendants with source notes.",
    keywords:
      "family tree parents siblings Jinnahbhai Poonja Mithibai Fatima Jinnah Emibai Rattanbai Dina Wadia Nusli Wadia descendants",
  },
  "/sources": {
    description:
      "Consult the primary sources, secondary references, archives, and image credits behind every page.",
    keywords: "references bibliography citations credits research primary secondary archive",
  },
};

const SOURCE_TYPE_LABELS = {
  primary: "Primary source",
  secondary: "Secondary source",
  archive: "Archive & image source",
} as const;

const PAGE_ENTRIES: ReadonlyArray<SearchEntry> = [
  {
    id: "home",
    title: "The Legacy — Home",
    category: "Home",
    description:
      "Begin the immersive journey through the life, leadership, and legacy of Muhammad Ali Jinnah.",
    href: "/",
    keywords: "home Quaid-e-Azam founder Pakistan 150 years",
  },
  ...NAV_LINKS.map((link) => ({
    id: `page-${link.href.replace(/\//g, "")}`,
    title: link.label,
    category: "Page",
    description: PAGE_SEARCH_META[link.href].description,
    href: link.href,
    keywords: PAGE_SEARCH_META[link.href].keywords,
  })),
];

export const SEARCH_INDEX: ReadonlyArray<SearchEntry> = [
  ...PAGE_ENTRIES,
  ...JOURNEY_CHAPTERS.map((chapter) => ({
    id: `biography-${chapter.id}`,
    title: chapter.title,
    category: `Biography · ${chapter.period}`,
    description: chapter.summary,
    href: `/biography#${chapter.id}`,
    keywords: "note" in chapter ? `${chapter.note} ${chapter.period}` : chapter.period,
  })),
  ...FULL_TIMELINE_EVENTS.map((event) => ({
    id: `timeline-${event.id}`,
    title: event.title,
    category: `Timeline · ${event.dateLabel}`,
    description: event.description,
    href: `/timeline#${event.id}`,
    keywords: `${event.year} ${event.dateLabel}`,
  })),
  ...MOVEMENT_CHAPTERS.map((chapter) => ({
    id: `movement-${chapter.id}`,
    title: chapter.title,
    category: `Pakistan Movement · ${chapter.period}`,
    description: chapter.summary,
    href: `/pakistan-movement#${chapter.id}`,
    keywords: `${chapter.period} ${chapter.keyPoints.join(" ")}`,
  })),
  ...SPEECHES.map((speech) => ({
    id: `speech-${speech.id}`,
    title: speech.title,
    category: `Speech · ${speech.dateLabel}`,
    description: speech.excerpt,
    href: `/speeches#${speech.slug}`,
    keywords: `${speech.location} ${speech.background}`,
  })),
  ...QUOTATIONS.map((quote) => ({
    id: `vision-${quote.id}`,
    title: quote.category,
    category: `Vision · ${quote.dateLabel}`,
    description: quote.text,
    href: `/vision#${quote.id}`,
    keywords: `${quote.attribution} ${quote.context} ${quote.category}`,
  })),
  ...MUSEUM_ARTIFACTS.map((artifact) => ({
    id: `museum-${artifact.id}`,
    title: artifact.title,
    category: `Museum · ${artifact.category}`,
    description: artifact.description,
    href: `/museum#${artifact.slug}`,
    keywords: `${artifact.dateLabel} ${artifact.credit.author} ${artifact.credit.institution}`,
  })),
  ...HISTORICAL_PLACES.map((place) => ({
    id: `place-${place.id}`,
    title: place.name,
    category: `Historical place · ${place.region}`,
    description: place.summary,
    href: `/interactive-map#place-${place.id}`,
    keywords: `${place.kind} ${place.period} ${place.region}`,
  })),
  ...LEGACY_CHAPTERS.map((chapter) => ({
    id: `legacy-${chapter.id}`,
    title: chapter.title,
    category: `Legacy · ${chapter.period}`,
    description: chapter.summary,
    href: `/legacy#${chapter.id}`,
    keywords: chapter.period,
  })),
  ...FAMILY_MEMBERS.map((member) => ({
    id: `family-${member.id}`,
    title: member.name,
    category: `Family Tree · ${member.relation}`,
    description: member.summary,
    href: "/family-tree",
    keywords: `${member.relation} ${"lifespan" in member ? member.lifespan : ""} ${member.detail}`,
  })),
  ...SOURCES.map((source) => ({
    id: `source-${source.id}`,
    title: source.title,
    category: SOURCE_TYPE_LABELS[source.type],
    description: source.notes,
    href: `/sources#${source.id}`,
    keywords: `${source.institution} ${"author" in source ? source.author : ""} ${
      "shortLabel" in source ? source.shortLabel : ""
    }`,
  })),
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function searchSite(query: string, limit = 10): ReadonlyArray<SearchEntry> {
  const normalizedQuery = normalizeText(query.trim());

  if (!normalizedQuery) {
    return [];
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  return SEARCH_INDEX.map((entry) => {
    const title = normalizeText(entry.title);
    const category = normalizeText(entry.category);
    const description = normalizeText(entry.description);
    const keywords = normalizeText(entry.keywords ?? "");
    const haystack = `${title} ${category} ${description} ${keywords}`;

    if (!tokens.every((token) => haystack.includes(token))) {
      return null;
    }

    let score = 0;

    for (const token of tokens) {
      if (title.startsWith(token)) {
        score += 10;
      } else if (title.includes(token)) {
        score += 7;
      } else if (category.includes(token)) {
        score += 4;
      } else if (keywords.includes(token)) {
        score += 2;
      } else {
        score += 1;
      }
    }

    if (title.includes(normalizedQuery)) {
      score += 8;
    }

    if (category.includes(normalizedQuery)) {
      score += 3;
    }

    return { entry, score };
  })
    .filter((result): result is { entry: SearchEntry; score: number } => result !== null)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((result) => result.entry);
}
