import type { ImageCredit } from "@/types/history";

export const IMAGE_CREDITS = {
  jinnah1945: {
    sourceTitle: "Muhammad Ali Jinnah in 1945",
    author: "Unknown photographer",
    institution: "Wikimedia Commons (public domain)",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah1945a.jpg",
    modifications: "Converted to WebP; resized, gently contrast-balanced, and sharpened for web.",
  },
  jinnahSeated: {
    sourceTitle: "Quaid-e-Azam Jinnah (album portrait)",
    author: "Ministry of Information & Broadcasting, Government of Pakistan",
    institution: "Wikimedia Commons (public domain)",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Quaid-e-Azam_Jinnah.jpg",
    modifications: "Resized and converted to WebP.",
  },
  karachi1897: {
    sourceTitle: "A street in Old Town, Karachi, India. Photograph, 1897 (Wellcome V0029261)",
    author: "Attributed to R. Jalbhoy / Wellcome Collection",
    institution: "Wellcome Collection",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:A_street_in_Old_Town,_Karachi,_India._Photograph,_1897._Wellcome_V0029261.jpg",
    modifications: "Resized and converted to WebP.",
  },
  jinnah1910: {
    sourceTitle: "Muhammad Ali Jinnah, circa 1910",
    author: "Unknown photographer",
    institution: "Wikimedia Commons (public domain)",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mohammad_Ali_Jinnah,_1910.jpg",
    modifications: "Resized and converted to WebP.",
  },
  leagueLeaders1940: {
    sourceTitle: "Muslim League leaders after a dinner party, Lahore, 1940 (Photo 429/6)",
    author: "Unknown photographer",
    institution: "British Library via Wikimedia Commons",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Muslim_League_leaders_after_a_dinner_party,_1940_(Photo_429-6).jpg",
    modifications: "Converted to WebP.",
  },
  mountbattenJinnah1947: {
    sourceTitle: "Lord and Lady Mountbatten with Muhammad Ali Jinnah, 1947 (IWM IND 5302)",
    author: "No. 9 Army Film & Photographic Unit",
    institution: "Imperial War Museums via Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mountbatten_Jinnah.jpg",
    modifications: "Resized and converted to WebP.",
  },
  jinnahGandhi1944: {
    sourceTitle: "Muhammad Ali Jinnah and Mohandas Gandhi, 1944",
    author: "Kulwant Roy",
    institution: "Wikimedia Commons (public domain)",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah_and_Gandhi.jpg",
    modifications: "Resized and converted to WebP.",
  },
  jinnahSpeaking1947: {
    sourceTitle: "Jinnah speaking on 14 August 1947",
    author: "Unknown photographer",
    institution: "National Archives of Pakistan Picture Gallery via Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah_speaking_on_14_August_1947.jpg",
    modifications: "Converted to WebP.",
  },
  jinnahRadio1947: {
    sourceTitle: "Jinnah announces the creation of Pakistan over All India Radio, 3 June 1947",
    author: "Unknown photographer",
    institution: "Wikimedia Commons (public domain)",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Jinnah_announces_the_creation_of_Pakistan_over_All_India_Radio.jpg",
    modifications: "Converted to WebP.",
  },
  map1946: {
    sourceTitle:
      "News map of British India and areas demanded by the All-India Muslim League, 12 May 1946",
    author: "AP Wirephoto (photographer unknown)",
    institution: "Wikimedia Commons (public domain)",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:1946_Map_of_British_India_with_areas_demanded_for_separate_Pakistan_by_Muslim_League.jpg",
    modifications: "Converted to WebP.",
  },
  lahoreResolutionNews: {
    sourceTitle:
      "Resolutions Passed in Lahore — Triumph for Mr. Jinnah's Leadership (newspaper report, 1940)",
    author: "Unknown (newspaper report, 1940)",
    institution: "Wikimedia Commons / English Wikipedia (PD-Pakistan)",
    license: "PD-Pakistan (public domain)",
    sourceUrl: "https://en.wikipedia.org/wiki/File:Lahore_Resolution_News_BurhanAhmed.png",
    modifications: "Converted to WebP.",
  },
  patna1938: {
    sourceTitle: "All-India Muslim League, 26th Session at Patna, December 1938 (Photo 429/5)",
    author: "Unknown photographer",
    institution: "British Library via Wikimedia Commons",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:All_India_Muslim_League,_26th_Session_at_Patna,_December_1938_(Photo_429-5).jpg",
    modifications: "Converted to WebP.",
  },
  mazarNight: {
    sourceTitle: "Mazar-e-Quaid at night",
    author: "Besal1966",
    institution: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mazar_View_at_night.JPG",
    modifications: "Resized and converted to WebP.",
  },
  signature: {
    sourceTitle: "Signature of Muhammad Ali Jinnah",
    author: "Original: Irfan0552007; vectorisation: Edu!",
    institution: "Wikimedia Commons (public domain)",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah_signature.svg",
  },
} as const satisfies Record<string, ImageCredit>;
