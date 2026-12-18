import { IMAGE_CREDITS } from "@/content/image-credits";
import type { MuseumArtifact } from "@/types/museum";

export const MUSEUM_ARTIFACTS = [
  {
    id: "karachi-old-town-1897",
    slug: "karachi-old-town-1897",
    title: "A Street in Old Town, Karachi",
    category: "Photography",
    dateLabel: "1897",
    description:
      "A street in the old town of Karachi, photographed for the Karachi Plague Committee's album in 1897, twenty-one years after Jinnah's birth in the city.",
    image: {
      src: "/images/historical/karachi-1897.webp",
      alt: "Sepia photograph of a street in old Karachi in 1897, with stone and timber buildings and residents gathered along the road.",
      width: 1600,
      height: 1284,
    },
    credit: IMAGE_CREDITS.karachi1897,
    sourceIds: ["wellcome-karachi-1897"],
  },
  {
    id: "news-map-1946",
    slug: "news-map-1946",
    title: "News Map of British India and the Muslim League's Demand",
    category: "Historical Maps",
    dateLabel: "12 May 1946",
    description:
      "An Associated Press Wirephoto map showing British India, the princely states, and the areas demanded by the All-India Muslim League for an independent Pakistan.",
    image: {
      src: "/images/museum/map-1946.webp",
      alt: "Black-and-white news map of the Indian subcontinent from May 1946, with shaded regions marking the areas demanded by the All-India Muslim League.",
      width: 871,
      height: 986,
    },
    credit: IMAGE_CREDITS.map1946,
    sourceIds: ["commons-map-1946"],
  },
  {
    id: "lahore-resolution-news-1940",
    slug: "lahore-resolution-news-1940",
    title: "Resolutions Passed in Lahore",
    category: "Newspapers",
    dateLabel: "1940",
    description:
      "A contemporary newspaper report headlined 'Triumph for Mr. Jinnah's Leadership', describing the passage of the main resolution at Lahore in March 1940.",
    image: {
      src: "/images/museum/lahore-resolution-1940.webp",
      alt: "Clipping of a 1940 newspaper report headlined 'Resolutions Passed in Lahore' and 'Triumph for Mr. Jinnah's Leadership'.",
      width: 870,
      height: 601,
    },
    credit: IMAGE_CREDITS.lahoreResolutionNews,
    sourceIds: ["wikipedia-lahore-resolution-news"],
  },
  {
    id: "jinnah-gandhi-1944",
    slug: "jinnah-gandhi-1944",
    title: "Jinnah and Gandhi in Conversation",
    category: "Photography",
    dateLabel: "1944",
    description:
      "Muhammad Ali Jinnah and Mohandas Gandhi photographed in 1944, the year of their negotiations in Bombay over the political future of India.",
    image: {
      src: "/images/historical/jinnah-gandhi-1944.webp",
      alt: "Black-and-white photograph of Muhammad Ali Jinnah standing in a suit while Mohandas Gandhi, seated with a walking stick, gestures toward him, 1944.",
      width: 1400,
      height: 1055,
    },
    credit: IMAGE_CREDITS.jinnahGandhi1944,
    sourceIds: ["commons-jinnah-gandhi-1944", "britannica-jinnah"],
  },
  {
    id: "muslim-league-patna-1938",
    slug: "muslim-league-patna-1938",
    title: "All-India Muslim League Session at Patna",
    category: "Photography",
    dateLabel: "December 1938",
    description:
      "Delegates and leaders gathered at the 26th session of the All-India Muslim League in Patna in December 1938.",
    image: {
      src: "/images/museum/muslim-league-patna-1938.webp",
      alt: "Black-and-white photograph of a large gathering of delegates at the All-India Muslim League session in Patna, December 1938.",
      width: 750,
      height: 479,
    },
    credit: IMAGE_CREDITS.patna1938,
    sourceIds: ["commons-patna-1938"],
  },
] as const satisfies ReadonlyArray<MuseumArtifact>;
