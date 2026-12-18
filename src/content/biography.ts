import { IMAGE_CREDITS } from "@/content/image-credits";
import type { JourneyChapter } from "@/types/history";

export const HOME_INTRODUCTION = {
  eyebrow: "The Man Behind the Nation",
  title: "A lawyer who redrew the map of a subcontinent.",
  paragraphs: [
    "Muhammad Ali Jinnah (1876–1948) was a lawyer, statesman, and the founder of Pakistan. Born in Karachi, he trained as a barrister at Lincoln's Inn in London and built a successful legal practice in Bombay before entering the forefront of Indian political life.",
    "As leader of the All-India Muslim League, he transformed the demand for a separate Muslim homeland into a mass movement. His leadership culminated in the establishment of Pakistan on 14 August 1947, and he served as the new country's first Governor-General until his death in Karachi on 11 September 1948.",
  ],
  birthNote:
    "Encyclopaedia Britannica notes that Jinnah observed 25 December 1876 as his birthday; Karachi school records give 20 October 1875.",
  sourceIds: ["britannica-jinnah", "bbc-jinnah", "na-parliamentary-history"],
  portrait: {
    src: "/images/portraits/jinnah-seated.webp",
    alt: "Muhammad Ali Jinnah seated in an armchair, from an album published by the Government of Pakistan's Ministry of Information and Broadcasting.",
    width: 1000,
    height: 1264,
  },
  portraitCredit: IMAGE_CREDITS.jinnahSeated,
  signature: {
    src: "/images/historical/jinnah-signature.svg",
    alt: "Signature of Muhammad Ali Jinnah.",
    width: 250,
    height: 111,
  },
} as const;

export const JOURNEY_CHAPTERS = [
  {
    id: "the-beginning",
    number: "01",
    title: "The Beginning",
    period: "1876–1892",
    summary:
      "Muhammad Ali Jinnah was born in Karachi in 1876, the eldest of seven children of Jinnahbhai Poonja, a prosperous merchant, and Mithibai. After schooling in the city, he sailed for England in 1892 to train as a barrister.",
    note: "Britannica notes that Jinnah observed 25 December 1876 as his birthday, while Karachi school records give 20 October 1875.",
    image: {
      src: "/images/historical/karachi-1897.webp",
      alt: "A sepia photograph of a street in the old town of Karachi in 1897, showing stone and timber buildings, balconies, and residents gathered along the road.",
      width: 1600,
      height: 1284,
    },
    imageCredit: IMAGE_CREDITS.karachi1897,
    href: "/biography",
    sourceIds: ["britannica-jinnah", "na-gazette-2013"],
  },
  {
    id: "making-of-a-leader",
    number: "02",
    title: "The Making of a Leader",
    period: "1892–1916",
    summary:
      "At Lincoln's Inn in London, Jinnah trained for the bar and was called in 1895. Returning to India, he built a successful legal practice in Bombay, entered the Imperial Legislative Council, and joined the All-India Muslim League in 1913. By 1916 he had become president of the League and helped negotiate the Lucknow Pact with the Indian National Congress.",
    image: {
      src: "/images/historical/jinnah-1910.webp",
      alt: "Black-and-white portrait of a young Muhammad Ali Jinnah in a dark suit and tie, circa 1910.",
      width: 900,
      height: 1090,
    },
    imageCredit: IMAGE_CREDITS.jinnah1910,
    href: "/biography",
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
  },
  {
    id: "the-pakistan-movement",
    number: "03",
    title: "The Pakistan Movement",
    period: "1929–1946",
    summary:
      "Through the Fourteen Points of 1929, the Lahore Resolution of 1940, and the electoral success of 1946, Jinnah transformed the Muslim League into a mass movement demanding a separate homeland. The Lahore Resolution, adopted at the League's session in March 1940, called for independent states in the Muslim-majority regions of north-western and eastern India.",
    image: {
      src: "/images/historical/league-leaders-1940.webp",
      alt: "Black-and-white group portrait of All-India Muslim League leaders in Lahore, 1940, with Muhammad Ali Jinnah seated at the centre.",
      width: 750,
      height: 481,
    },
    imageCredit: IMAGE_CREDITS.leagueLeaders1940,
    href: "/pakistan-movement",
    sourceIds: ["britannica-jinnah", "na-gazette-2013"],
  },
  {
    id: "the-birth-of-pakistan",
    number: "04",
    title: "The Birth of Pakistan",
    period: "1947",
    summary:
      "On 14 August 1947, Pakistan came into being as an independent Dominion. Jinnah had been elected President of the first Constituent Assembly on 11 August, and in his address that day set out the principle that every citizen should be treated equally by the State. He was sworn in as Pakistan's first Governor-General on 15 August 1947.",
    note: "The first Constituent Assembly met at the Sindh Assembly Building in Karachi. Jinnah replied to Lord Mountbatten's address to the Assembly on 14 August 1947.",
    image: {
      src: "/images/historical/mountbatten-jinnah-1947.webp",
      alt: "Lord Louis Mountbatten, Muhammad Ali Jinnah, and Lady Edwina Mountbatten standing together in 1947.",
      width: 1100,
      height: 847,
    },
    imageCredit: IMAGE_CREDITS.mountbattenJinnah1947,
    href: "/biography",
    sourceIds: ["na-parliamentary-history", "na-11-august-1947", "na-14-august-1947"],
  },
  {
    id: "the-eternal-legacy",
    number: "05",
    title: "The Eternal Legacy",
    period: "1948–today",
    summary:
      "Jinnah died in Karachi on 11 September 1948, a little over a year after Pakistan's independence. His insistence on constitutional government, equal citizenship, and the welfare of the poor continues to shape how the nation remembers its founder.",
    image: {
      src: "/images/portraits/jinnah-seated.webp",
      alt: "Muhammad Ali Jinnah seated in an armchair, from an album published by the Government of Pakistan's Ministry of Information and Broadcasting.",
      width: 1000,
      height: 1264,
    },
    imageCredit: IMAGE_CREDITS.jinnahSeated,
    href: "/legacy",
    sourceIds: ["britannica-jinnah", "na-11-august-1947", "na-parliamentary-history"],
  },
] as const satisfies ReadonlyArray<JourneyChapter>;
