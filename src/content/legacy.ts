import { IMAGE_CREDITS } from "@/content/image-credits";
import type { ContentImage, ImageCredit } from "@/types/history";

export type LegacyChapter = {
  id: string;
  number: string;
  title: string;
  period: string;
  summary: string;
  sourceIds: ReadonlyArray<string>;
  image: ContentImage;
  imageCredit: ImageCredit;
};

export const LEGACY_CHAPTERS = [
  {
    id: "final-year",
    number: "01",
    title: "The Final Year",
    period: "1947–1948",
    summary:
      "After independence, Jinnah moved to Karachi and took up the office of Governor-General. The first year of Pakistan was consumed by the human and administrative consequences of partition. His health deteriorated, and he died in Karachi on 11 September 1948, barely a year after the new state came into being.",
    sourceIds: ["britannica-jinnah", "na-parliamentary-history"],
    image: {
      src: "/images/portraits/jinnah-seated.webp",
      alt: "Muhammad Ali Jinnah seated in an armchair, from an album published by the Government of Pakistan's Ministry of Information and Broadcasting.",
      width: 1000,
      height: 1264,
    },
    imageCredit: IMAGE_CREDITS.jinnahSeated,
  },
  {
    id: "constitutional-inheritance",
    number: "02",
    title: "A Constitutional Inheritance",
    period: "1947–today",
    summary:
      "Jinnah's address to the first Constituent Assembly on 11 August 1947 remains the most cited statement of his political philosophy. He insisted that the state should treat all citizens equally, that religion and caste should not determine the business of government, and that law and order were the first duties of a new administration.",
    sourceIds: ["na-11-august-1947", "na-parliamentary-history"],
    image: {
      src: "/images/historical/jinnah-speaking-1947.webp",
      alt: "Black-and-white photograph of Muhammad Ali Jinnah at a microphone in the Constituent Assembly, 14 August 1947.",
      width: 420,
      height: 300,
    },
    imageCredit: IMAGE_CREDITS.jinnahSpeaking1947,
  },
  {
    id: "the-new-state",
    number: "03",
    title: "The New State",
    period: "1947–1948",
    summary:
      "Pakistan began with a small administrative apparatus, unresolved borders, and the largest migration in the region's modern history. Jinnah's public statements in these months emphasised stability, the protection of life and property, and the welfare of ordinary citizens. The tasks he set out would outlast his brief tenure.",
    sourceIds: ["na-11-august-1947", "na-14-august-1947", "britannica-jinnah"],
    image: {
      src: "/images/historical/mountbatten-jinnah-1947.webp",
      alt: "Lord Louis Mountbatten, Muhammad Ali Jinnah, and Lady Edwina Mountbatten standing together in 1947.",
      width: 1100,
      height: 847,
    },
    imageCredit: IMAGE_CREDITS.mountbattenJinnah1947,
  },
  {
    id: "national-memory",
    number: "04",
    title: "National Memory",
    period: "1948–2026",
    summary:
      "In Pakistan, Jinnah is remembered as the Quaid-e-Azam, the Great Leader. His birthday, his speeches, and his portraits are woven into national ceremonies and school curricula. At the same time, scholars continue to debate how his constitutional vision should be understood and applied in a country that has changed profoundly since 1948.",
    sourceIds: ["britannica-jinnah", "na-gazette-2013"],
    image: {
      src: "/images/portraits/jinnah-1945.webp",
      alt: "Portrait of Muhammad Ali Jinnah in 1945, published in a political study of his life.",
      width: 835,
      height: 1276,
    },
    imageCredit: IMAGE_CREDITS.jinnah1945,
  },
  {
    id: "mazar-e-quaid",
    number: "05",
    title: "Mazar-e-Quaid",
    period: "Karachi",
    summary:
      "Jinnah was buried in Karachi, where his mausoleum, Mazar-e-Quaid, became one of the country's most recognisable national monuments. The white marble structure and its surrounding gardens draw visitors throughout the year and provide a physical centre for public remembrance of the founder.",
    sourceIds: ["commons-mazar-night"],
    image: {
      src: "/images/locations/mazar-e-quaid-night.webp",
      alt: "Mazar-e-Quaid, the mausoleum of Muhammad Ali Jinnah in Karachi, illuminated at night.",
      width: 1920,
      height: 1277,
    },
    imageCredit: IMAGE_CREDITS.mazarNight,
  },
] as const satisfies ReadonlyArray<LegacyChapter>;
