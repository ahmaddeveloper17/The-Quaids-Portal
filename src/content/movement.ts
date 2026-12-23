import { IMAGE_CREDITS } from "@/content/image-credits";
import type { ContentImage, ImageCredit } from "@/types/history";

export type MovementChapter = {
  id: string;
  number: string;
  title: string;
  period: string;
  summary: string;
  keyPoints: ReadonlyArray<string>;
  sourceIds: ReadonlyArray<string>;
  image?: ContentImage;
  imageCredit?: ImageCredit;
};

export const MOVEMENT_CHAPTERS: ReadonlyArray<MovementChapter> = [
  {
    id: "political-organisation",
    number: "01",
    title: "A Separate Political Voice",
    period: "1906–1916",
    summary:
      "The All-India Muslim League was founded at Dhaka in December 1906, a year after the partition of Bengal had sharpened Muslim political organisation. The League's early leaders sought safeguards within the British Indian system, while Jinnah—already a leading barrister and Congress figure—joined in 1913 and became its president in 1916.",
    keyPoints: [
      "The Muslim League was founded at Dhaka in 1906.",
      "Jinnah joined the League in 1913 after years in the Congress.",
      "The Lucknow Pact of 1916 saw the Congress and the League agree on a shared constitutional programme.",
    ],
    sourceIds: ["britannica-jinnah", "bbc-jinnah", "na-gazette-2013"],
    image: {
      src: "/images/historical/jinnah-1910.webp",
      alt: "Black-and-white portrait of a young Muhammad Ali Jinnah in a dark suit and tie, circa 1910.",
      width: 900,
      height: 1090,
    },
    imageCredit: IMAGE_CREDITS.jinnah1910,
  },
  {
    id: "constitutional-safeguards",
    number: "02",
    title: "The Constitutional Case",
    period: "1929–1935",
    summary:
      "As constitutional negotiations stalled, Jinnah presented the Muslim League's Fourteen Points in 1929. The programme set out safeguards for Muslim political rights, religious liberty, and representation. The Round Table Conferences and the Government of India Act of 1935 reshaped the arena in which the League would later contest elections.",
    keyPoints: [
      "Jinnah presented the Fourteen Points in 1929.",
      "The League pressed for constitutional safeguards rather than separation.",
      "The Government of India Act of 1935 expanded provincial electorates and autonomy.",
    ],
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
  },
  {
    id: "lahore-resolution",
    number: "03",
    title: "The Lahore Resolution",
    period: "1940",
    summary:
      "At its session in Lahore on 22–24 March 1940, the All-India Muslim League adopted the resolution that transformed the demand for safeguards into a demand for independent states in the Muslim-majority regions of north-western and eastern India. The resolution gave the movement a clear public objective and a national platform.",
    keyPoints: [
      "The League met at Lahore in March 1940.",
      "The resolution calls for independent states in Muslim-majority regions.",
      "The demand became the central programme of the League.",
    ],
    sourceIds: ["na-gazette-2013", "britannica-jinnah"],
    image: {
      src: "/images/historical/league-leaders-1940.webp",
      alt: "Black-and-white group portrait of All-India Muslim League leaders in Lahore, 1940, with Muhammad Ali Jinnah seated at the centre.",
      width: 750,
      height: 481,
    },
    imageCredit: IMAGE_CREDITS.leagueLeaders1940,
  },
  {
    id: "negotiation-and-war",
    number: "04",
    title: "Negotiation and the War Years",
    period: "1940–1945",
    summary:
      "The Second World War changed the political arithmetic of British India. The Cripps Mission of 1942, the Gandhi–Jinnah talks of 1944, and the Simla Conference of 1945 all failed to bridge the gap between the League and the Congress. Each round of negotiation reinforced the League's insistence that Muslim-majority areas required a distinct constitutional arrangement.",
    keyPoints: [
      "The Cripps Mission opened a new round of constitutional talks in 1942.",
      "Jinnah and Gandhi met in Bombay in September 1944.",
      "The Simla Conference of 1945 ended without agreement.",
    ],
    sourceIds: ["britannica-jinnah", "commons-jinnah-gandhi-1944"],
    image: {
      src: "/images/historical/jinnah-gandhi-1944.webp",
      alt: "Black-and-white photograph of Muhammad Ali Jinnah standing in a suit while Mohandas Gandhi, seated with a walking stick, gestures toward him, 1944.",
      width: 1400,
      height: 1055,
    },
    imageCredit: IMAGE_CREDITS.jinnahGandhi1944,
  },
  {
    id: "elections-and-cabinet-mission",
    number: "05",
    title: "The Decisive Contest",
    period: "1946",
    summary:
      "The provincial elections of 1946 demonstrated the Muslim League's organisational reach. The Cabinet Mission arrived in Delhi to negotiate the transfer of power, but its plan could not reconcile the League's demand for Pakistan with the Congress vision of a united India. The political deadlock moved inexorably toward partition.",
    keyPoints: [
      "The League campaigned across the Muslim-majority provinces.",
      "The Cabinet Mission proposed a complex federal arrangement.",
      "No settlement was reached between the League and the Congress.",
    ],
    sourceIds: ["britannica-jinnah", "na-parliamentary-history"],
  },
  {
    id: "partition-and-independence",
    number: "06",
    title: "Partition and Independence",
    period: "1947",
    summary:
      "On 3 June 1947 the British government announced its plan for partition. Jinnah broadcast his acceptance, and on 14 August Pakistan came into being as an independent Dominion. The following day he was sworn in as Governor-General, leading a new state through the first months of independence.",
    keyPoints: [
      "The 3 June plan set the timetable for partition.",
      "Pakistan became an independent Dominion on 14 August 1947.",
      "Jinnah was sworn in as the first Governor-General on 15 August.",
    ],
    sourceIds: [
      "na-parliamentary-history",
      "na-14-august-1947",
      "na-11-august-1947",
      "commons-jinnah-radio-1947",
    ],
    image: {
      src: "/images/historical/mountbatten-jinnah-1947.webp",
      alt: "Lord Louis Mountbatten, Muhammad Ali Jinnah, and Lady Edwina Mountbatten standing together in 1947.",
      width: 1100,
      height: 847,
    },
    imageCredit: IMAGE_CREDITS.mountbattenJinnah1947,
  },
];
