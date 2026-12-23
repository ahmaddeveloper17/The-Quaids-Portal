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
    sourceIds: ["na-11-august-1947", "na-parliamentary-history", "bbc-jinnah-recordings"],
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
    audio: {
      title: "Reply to Lord Mountbatten's address",
      durationLabel: "4 min 16 sec",
      embedUrl:
        "https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F485336715&color=%23c6a15b&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false",
      sourceUrl: "https://soundcloud.com/farazc21/quaid-e-azam-on-14-aug-1947",
      credit:
        "Historical recording preserved by All India Radio and Radio Pakistan; digital copy shared on SoundCloud by farazc21.",
      note: "Recorded in Karachi by sound engineers from All India Radio on the day Pakistan came into existence. The 11 August address survives as an official transcript; no verified complete recording of it is known.",
    },
    sourceIds: ["na-14-august-1947", "na-parliamentary-history", "bbc-jinnah-recordings"],
    image: {
      src: "/images/historical/jinnah-speaking-1947.webp",
      alt: "Black-and-white photograph of Muhammad Ali Jinnah at a microphone in the Constituent Assembly, 14 August 1947.",
      width: 420,
      height: 300,
    },
    imageCredit: IMAGE_CREDITS.jinnahSpeaking1947,
  },
] as const satisfies ReadonlyArray<Speech>;
