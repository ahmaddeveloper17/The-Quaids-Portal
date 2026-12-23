import type { TimelineEvent } from "@/types/history";

export const TIMELINE_PREVIEW_EVENTS = [
  {
    id: "1876-birth",
    year: "1876",
    dateLabel: "25 December 1876",
    title: "Born in Karachi",
    description:
      "Muhammad Ali Jinnah was born in Karachi, the eldest of seven children of merchant Jinnahbhai Poonja and Mithibai. Britannica noted that school records gave 20 October 1875 as his birth date.",
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
    relatedIds: ["1892-england"],
  },
  {
    id: "1892-england",
    year: "1892",
    dateLabel: "1892",
    title: "Journey to England",
    description:
      "Jinnah travelled to London to train as a barrister and joined Lincoln's Inn. He was called to the bar in 1895 and returned to India in 1896.",
    sourceIds: ["bbc-jinnah", "britannica-jinnah", "na-gazette-2013"],
    relatedIds: ["1876-birth", "1913-muslim-league"],
  },
  {
    id: "1913-muslim-league",
    year: "1913",
    dateLabel: "1913",
    title: "Joined the All-India Muslim League",
    description:
      "After years of legal practice and involvement with the Indian National Congress, Jinnah joined the All-India Muslim League.",
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
    relatedIds: ["1916-lucknow-pact"],
  },
  {
    id: "1916-lucknow-pact",
    year: "1916",
    dateLabel: "1916",
    title: "Lucknow Pact and League Presidency",
    description:
      "The Congress and the Muslim League held joint sessions at Lucknow and concluded the Lucknow Pact. Jinnah was elected president of the Muslim League.",
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
    relatedIds: ["1913-muslim-league", "1929-fourteen-points"],
  },
  {
    id: "1929-fourteen-points",
    year: "1929",
    dateLabel: "1929",
    title: "The Fourteen Points",
    description:
      "Jinnah presented the Muslim League's Fourteen Points, a constitutional programme that set out safeguards for Muslim political rights and religious liberty.",
    sourceIds: ["britannica-jinnah"],
    relatedIds: ["1940-lahore-resolution"],
  },
  {
    id: "1940-lahore-resolution",
    year: "1940",
    dateLabel: "23 March 1940",
    title: "The Lahore Resolution",
    description:
      "At its three-day session in Lahore on 22–24 March 1940, the All-India Muslim League adopted the Lahore Resolution, calling for independent states in the Muslim-majority regions of India.",
    sourceIds: ["na-gazette-2013", "britannica-jinnah"],
    relatedIds: ["1929-fourteen-points", "1947-independence"],
  },
  {
    id: "1947-independence",
    year: "1947",
    dateLabel: "14–15 August 1947",
    title: "Independence and First Governor-General",
    description:
      "Pakistan became an independent Dominion on 14 August. Jinnah replied to Lord Mountbatten in the Constituent Assembly and was sworn in as the country's first Governor-General on 15 August.",
    sourceIds: [
      "na-parliamentary-history",
      "na-14-august-1947",
      "na-11-august-1947",
      "britannica-jinnah",
    ],
    relatedIds: ["1940-lahore-resolution", "1948-passing"],
  },
  {
    id: "1948-passing",
    year: "1948",
    dateLabel: "11 September 1948",
    title: "Passing of the Quaid-e-Azam",
    description:
      "Muhammad Ali Jinnah died in Karachi on 11 September 1948, a little more than a year after Pakistan's independence.",
    sourceIds: ["britannica-jinnah", "na-parliamentary-history"],
    relatedIds: ["1947-independence"],
  },
] as const satisfies ReadonlyArray<TimelineEvent>;
