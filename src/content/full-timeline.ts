import type { TimelineEvent } from "@/types/history";

export const FULL_TIMELINE_EVENTS = [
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
      "Jinnah travelled to London to train as a barrister and joined Lincoln's Inn, beginning the legal education that shaped his public career.",
    sourceIds: ["bbc-jinnah", "britannica-jinnah", "na-gazette-2013"],
    relatedIds: ["1895-called-to-bar", "1896-return-to-india"],
  },
  {
    id: "1895-called-to-bar",
    year: "1895",
    dateLabel: "1895",
    title: "Called to the Bar",
    description:
      "Jinnah was called to the bar at Lincoln's Inn. He returned to India the following year and began practising law in Bombay.",
    sourceIds: ["bbc-jinnah", "britannica-jinnah"],
    relatedIds: ["1896-return-to-india"],
  },
  {
    id: "1896-return-to-india",
    year: "1896",
    dateLabel: "1896",
    title: "Return to India",
    description:
      "Jinnah returned to India and established a legal practice in Bombay. The city became his professional base and a stage for his later political work.",
    sourceIds: ["bbc-jinnah", "britannica-jinnah"],
    relatedIds: ["1906-muslim-league-founded"],
  },
  {
    id: "1906-muslim-league-founded",
    year: "1906",
    dateLabel: "December 1906",
    title: "All-India Muslim League Founded",
    description:
      "The All-India Muslim League was founded at Dhaka. Jinnah was not among its founders, but the organisation he later led became the principal vehicle of the demand for Pakistan.",
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
    relatedIds: ["1913-muslim-league"],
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
    relatedIds: ["1929-fourteen-points"],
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
    relatedIds: ["1944-gandhi-jinnah-talks", "1946-elections"],
  },
  {
    id: "1944-gandhi-jinnah-talks",
    year: "1944",
    dateLabel: "September 1944",
    title: "Gandhi–Jinnah Talks",
    description:
      "Jinnah and Mohandas Gandhi met in Bombay for negotiations on the political future of India. The talks did not resolve the central disagreement over a separate Muslim homeland.",
    sourceIds: ["commons-jinnah-gandhi-1944", "britannica-jinnah"],
    relatedIds: ["1946-elections"],
  },
  {
    id: "1946-elections",
    year: "1946",
    dateLabel: "1946",
    title: "Elections and Cabinet Mission",
    description:
      "The Muslim League demonstrated its electoral strength in the provincial elections and took part in the Cabinet Mission negotiations in Delhi. The impasse over India's constitutional future continued.",
    sourceIds: ["britannica-jinnah", "na-parliamentary-history"],
    relatedIds: ["1947-radio-announcement"],
  },
  {
    id: "1947-radio-announcement",
    year: "1947",
    dateLabel: "3 June 1947",
    title: "Announcement of the Partition Plan",
    description:
      "The British government announced its plan for the partition of India. Jinnah broadcast his acceptance of the plan over All India Radio as the prospect of Pakistan became concrete.",
    sourceIds: ["commons-jinnah-radio-1947", "britannica-jinnah"],
    relatedIds: ["1947-assembly-address"],
  },
  {
    id: "1947-assembly-address",
    year: "1947",
    dateLabel: "11 August 1947",
    title: "Address to the First Constituent Assembly",
    description:
      "Jinnah was elected President of Pakistan's first Constituent Assembly and addressed the House, setting out the principle that religion and caste should have nothing to do with the business of the State.",
    sourceIds: ["na-11-august-1947", "na-parliamentary-history"],
    relatedIds: ["1947-independence"],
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
    relatedIds: ["1948-passing"],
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
