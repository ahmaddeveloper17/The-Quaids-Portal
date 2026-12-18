import { IMAGE_CREDITS } from "@/content/image-credits";
import type { Speech } from "@/types/speech";

export const SPEECHES = [
  {
    id: "presidential-address-11-august-1947",
    slug: "constituent-assembly-address-11-august-1947",
    title: "Presidential Address to the First Constituent Assembly",
    dateLabel: "11 August 1947",
    dateISO: "1947-08-11",
    location: "Constituent Assembly of Pakistan, Karachi",
    language: "English",
    background:
      "Elected the first President of Pakistan's Constituent Assembly on 11 August 1947, Jinnah addressed the House two days before independence. He described the Assembly's dual task of framing a constitution and serving as a sovereign legislature, and set out the principle that religion and caste should have nothing to do with the business of the State.",
    excerpt:
      "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
    originalSourceUrl: "https://na.gov.pk/en/content.php?id=74",
    transcriptStatus: "Official transcript published by the National Assembly of Pakistan",
    audioAvailable: false,
    sourceIds: ["na-11-august-1947", "na-parliamentary-history"],
  },
  {
    id: "presidential-reply-14-august-1947",
    slug: "constituent-assembly-reply-14-august-1947",
    title: "Presidential Reply at the Inauguration of the Constituent Assembly",
    dateLabel: "14 August 1947",
    dateISO: "1947-08-14",
    location: "Constituent Assembly of Pakistan, Karachi",
    language: "English",
    background:
      "On 14 August 1947, Lord Mountbatten addressed the Constituent Assembly of Pakistan as the transfer of power took effect. Jinnah replied as President of the Assembly, thanking the King and the Mountbattens and pledging co-operation with all communities and friendly relations with other nations.",
    excerpt:
      "Finally, I thank you for your good wishes for Pakistan, and I assure you that we shall not be wanting in friendly spirit with our neighbours and with all the nations of the world.",
    originalSourceUrl: "https://na.gov.pk/uploads/documents/1434523887_782.pdf",
    transcriptStatus:
      "Official proceedings published by the National Assembly of Pakistan; the printed record notes the reply was not corrected by the President",
    audioAvailable: false,
    sourceIds: ["na-14-august-1947", "na-parliamentary-history"],
    image: {
      src: "/images/historical/jinnah-speaking-1947.webp",
      alt: "Black-and-white photograph of Muhammad Ali Jinnah at a microphone in the Constituent Assembly, 14 August 1947.",
      width: 420,
      height: 300,
    },
    imageCredit: IMAGE_CREDITS.jinnahSpeaking1947,
  },
] as const satisfies ReadonlyArray<Speech>;
