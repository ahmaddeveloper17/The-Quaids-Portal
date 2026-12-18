import type { HistorySource } from "@/types/history";

const ACCESS_DATE = "2026-12-18";

export const SOURCES = [
  {
    id: "britannica-jinnah",
    title: "Mohammed Ali Jinnah",
    author: "Mahmud Husain and The Editors of Encyclopaedia Britannica",
    institution: "Encyclopaedia Britannica",
    url: "https://www.britannica.com/biography/Mohammed-Ali-Jinnah",
    accessDate: ACCESS_DATE,
    type: "secondary",
    verificationStatus: "verified-secondary",
    notes:
      "Biographical overview. Notes that Jinnah observed 25 December 1876 as his birth date, while Karachi school records give 20 October 1875.",
  },
  {
    id: "bbc-jinnah",
    title: "Historic Figures: Mohammad Ali Jinnah (1876–1948)",
    institution: "BBC History",
    url: "https://www.bbc.com/history/historic_figures/jinnah_mohammad_ali.shtml",
    publishedDate: "2006-09-05",
    accessDate: ACCESS_DATE,
    type: "secondary",
    verificationStatus: "verified-secondary",
    notes:
      "Used as a cross-check for Jinnah's education, legal career, and entry into the Muslim League.",
  },
  {
    id: "na-11-august-1947",
    title:
      "Address of the Founder of Pakistan Quaid-e-Azam Muhammad Ali Jinnah on 11th August, 1947 to 1st Constituent Assembly",
    institution: "National Assembly of Pakistan",
    shortLabel: "National Assembly · 11 August 1947 address",
    url: "https://na.gov.pk/en/content.php?id=74",
    accessDate: ACCESS_DATE,
    type: "primary",
    verificationStatus: "verified-primary",
    notes:
      "Official transcript reproduced by the National Assembly of Pakistan. All quotations from this address follow this transcript.",
  },
  {
    id: "na-14-august-1947",
    title:
      "Constituent Assembly of Pakistan Debates: Inauguration of the Pakistan Constituent Assembly, 14 August 1947",
    institution: "National Assembly of Pakistan",
    shortLabel: "National Assembly · 14 August 1947 debates",
    url: "https://na.gov.pk/uploads/documents/1434523887_782.pdf",
    accessDate: ACCESS_DATE,
    type: "primary",
    verificationStatus: "verified-primary",
    notes:
      "Official proceedings PDF. The printed record notes that the President's reply was not corrected by him.",
  },
  {
    id: "na-parliamentary-history",
    title: "Parliamentary History",
    institution: "National Assembly of Pakistan",
    shortLabel: "National Assembly · Parliamentary history",
    url: "https://www.na.gov.pk/en/content.php?id=75",
    accessDate: ACCESS_DATE,
    type: "secondary",
    verificationStatus: "verified-secondary",
    notes:
      "Institutional record of the first Constituent Assembly: first session on 10 August 1947, Jinnah's election as President on 11 August, his reply to Lord Mountbatten on 14 August, and his swearing-in as Governor-General on 15 August 1947.",
  },
  {
    id: "na-gazette-2013",
    title:
      "The National Assembly of Pakistan Gazette: Special Issue Commemorating the 137th Birthday of Quaid-e-Azam Muhammad Ali Jinnah",
    institution: "National Assembly of Pakistan",
    shortLabel: "National Assembly · 2013 Gazette",
    url: "https://www.na.gov.pk/uploads/documents/1393237355_142.pdf",
    publishedDate: "November 2013",
    accessDate: ACCESS_DATE,
    type: "secondary",
    verificationStatus: "verified-secondary",
    notes:
      "Includes a chronology of Jinnah's life (25 December 1876 – 11 September 1948) and records the All-India Muslim League session at Lahore on 22–24 March 1940.",
  },
  {
    id: "wellcome-karachi-1897",
    title: "A street in Old Town, Karachi, India. Photograph, 1897 (Wellcome V0029261)",
    institution: "Wellcome Collection via Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:A_street_in_Old_Town,_Karachi,_India._Photograph,_1897._Wellcome_V0029261.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes:
      "Digitised album photograph associated with the Karachi Plague Committee, 1897. Licensed CC BY 4.0; attribution required.",
  },
  {
    id: "commons-jinnah-1945",
    title: "Muhammad Ali Jinnah in 1945 (Jinnah1945a)",
    institution: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Jinnah1945a.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes:
      "Public-domain portrait published in Matlubul Hassan Saiyid, Muhammad Ali Jinnah: A Political Study (Lahore: Shaikh Muhammad Ashraf, 1945).",
  },
  {
    id: "commons-jinnah-seated",
    title: "Quaid-e-Azam Jinnah (album portrait)",
    institution: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Quaid-e-Azam_Jinnah.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes:
      "Public-domain photograph from an album published by the Ministry of Information & Broadcasting, Government of Pakistan. The source record does not state an exact date.",
  },
  {
    id: "commons-jinnah-1910",
    title: "Muhammad Ali Jinnah, circa 1910",
    institution: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Mohammad_Ali_Jinnah,_1910.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes: "Public-domain portrait of Jinnah as a barrister, circa 1910.",
  },
  {
    id: "commons-league-leaders-1940",
    title: "Muslim League leaders after a dinner party, Lahore, 1940 (British Library Photo 429/6)",
    institution: "British Library via Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Muslim_League_leaders_after_a_dinner_party,_1940_(Photo_429-6).jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes:
      "Group portrait with Jinnah seated in the centre; digitised by the British Library from Photo 429/(6). Public domain.",
  },
  {
    id: "commons-mountbatten-jinnah-1947",
    title: "Lord and Lady Mountbatten with Muhammad Ali Jinnah, 1947 (IWM IND 5302)",
    institution: "Imperial War Museums via Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Mountbatten_Jinnah.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes:
      "Photograph by No. 9 Army Film & Photographic Unit from the collections of the Imperial War Museums. Public domain.",
  },
  {
    id: "commons-jinnah-gandhi-1944",
    title: "Muhammad Ali Jinnah and Mohandas Gandhi, 1944",
    institution: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Jinnah_and_Gandhi.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes: "Photograph by Kulwant Roy, 1944. Public domain per Wikimedia Commons.",
  },
  {
    id: "commons-jinnah-speaking-1947",
    title: "Jinnah speaking on 14 August 1947",
    institution: "National Archives of Pakistan Picture Gallery via Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Jinnah_speaking_on_14_August_1947.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes:
      "Photograph captioned as Jinnah replying to Lord Mountbatten's address in the Constituent Assembly on 14 August 1947. Public domain.",
  },
  {
    id: "commons-jinnah-radio-1947",
    title: "Jinnah announces the creation of Pakistan over All India Radio, 3 June 1947",
    institution: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Jinnah_announces_the_creation_of_Pakistan_over_All_India_Radio.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes: "Public-domain photograph captioned with the date 3 June 1947 on Wikimedia Commons.",
  },
  {
    id: "commons-map-1946",
    title:
      "News map of British India and areas demanded by the All-India Muslim League, 12 May 1946",
    institution: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:1946_Map_of_British_India_with_areas_demanded_for_separate_Pakistan_by_Muslim_League.jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes: "AP Wirephoto news map, dated 12 May 1946. Tagged public domain on Wikimedia Commons.",
  },
  {
    id: "wikipedia-lahore-resolution-news",
    title:
      "Resolutions Passed in Lahore — Triumph for Mr. Jinnah's Leadership (newspaper report, 1940)",
    institution: "Wikimedia Commons / English Wikipedia (PD-Pakistan)",
    url: "https://en.wikipedia.org/wiki/File:Lahore_Resolution_News_BurhanAhmed.png",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes: "Period newspaper report reproduced and tagged PD-Pakistan on English Wikipedia.",
  },
  {
    id: "commons-patna-1938",
    title: "All-India Muslim League, 26th Session at Patna, December 1938 (Photo 429/5)",
    institution: "British Library via Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:All_India_Muslim_League,_26th_Session_at_Patna,_December_1938_(Photo_429-5).jpg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes: "Photograph digitised by the British Library from Photo 429/(5). Public domain.",
  },
  {
    id: "commons-mazar-night",
    title: "Mazar-e-Quaid at night",
    author: "Besal1966",
    institution: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Mazar_View_at_night.JPG",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes:
      "Contemporary photograph of the mausoleum, licensed CC BY-SA 4.0. Resized and converted to WebP; the adaptation is shared under the same licence.",
  },
  {
    id: "commons-jinnah-signature",
    title: "Signature of Muhammad Ali Jinnah",
    institution: "Wikimedia Commons (public domain)",
    url: "https://commons.wikimedia.org/wiki/File:Jinnah_signature.svg",
    accessDate: ACCESS_DATE,
    type: "archive",
    verificationStatus: "verified-secondary",
    notes:
      "Public-domain signature; original by Irfan0552007, vectorised by Edu!. Kept as SVG without modification.",
  },
] as const satisfies ReadonlyArray<HistorySource>;

export type SourceId = (typeof SOURCES)[number]["id"];

export const SOURCE_IDS = SOURCES.map((source) => source.id);
