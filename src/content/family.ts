export type FamilyPhoto = {
  src: string;
  alt: string;
  credit: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
  position?: string;
};

export type FamilyMember = {
  id: string;
  name: string;
  relation: string;
  lifespan?: string;
  summary: string;
  detail: string;
  photo?: FamilyPhoto;
  sourceIds: ReadonlyArray<string>;
  href?: string;
  hrefLabel?: string;
};

export type FamilyGeneration = {
  id: string;
  label: string;
  kicker: string;
  description: string;
  memberIds: ReadonlyArray<string>;
};

export const FAMILY_MEMBERS = [
  {
    id: "jinnahbhai-poonja",
    name: "Jinnahbhai Poonja",
    relation: "Father",
    lifespan: "Born 1850",
    summary: "A merchant from Paneli in Kathiawar who settled in Karachi with his wife, Mithibai.",
    detail:
      "Jinnahbhai Poonja belonged to a mercantile family from Paneli in the Gondal State of Kathiawar. Born in 1850, he married Shirin Bibi, known in the family as Mithibai, in 1874 and moved to Karachi, where the couple rented rooms on the second floor of Wazir Mansion. Their eldest son, Muhammad Ali, was born there in 1876.",
    photo: {
      src: "/images/family/jinnahbhai-poonja.webp",
      alt: "Portrait of Jinnahbhai Poonja wearing a turban",
      credit: "National Archives of Pakistan Picture Gallery, via Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah_Poonjha.jpg",
      position: "center 20%",
    },
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family"],
  },
  {
    id: "mithibai",
    name: "Mithibai (Shirin Bibi)",
    relation: "Mother",
    lifespan: "Married 1874",
    summary:
      "Jinnah's mother, known in the family as Mithibai and recorded in the Academy's Life and Times as Shirin Bibi.",
    detail:
      "The Life and Times records that Jinnahbhai Poonja married Shirin Bibi, known in the family as Mithibai, in 1874. She gave birth to seven children, beginning with Muhammad Ali on 25 December 1876. She died while her son was studying in England. Dawn notes that she arranged his first marriage before he sailed, fearing he might otherwise marry an Englishwoman.",
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family"],
  },
  {
    id: "muhammad-ali-jinnah",
    name: "Muhammad Ali Jinnah",
    relation: "Eldest child · Founder of Pakistan",
    lifespan: "1876–1948",
    summary:
      "The eldest of seven children; barrister, leader of the All-India Muslim League, and first Governor-General of Pakistan.",
    detail:
      "Born in Karachi on 25 December 1876 according to the Academy's Life and Times, a date Britannica notes Jinnah observed as his birthday even though Karachi school records give 20 October 1875. He trained as a barrister at Lincoln's Inn, married Emibai in 1892 and Rattanbai Petit in 1918, and had one daughter, Dina. He died in Karachi on 11 September 1948.",
    photo: {
      src: "/images/portraits/jinnah-1945.webp",
      alt: "Muhammad Ali Jinnah in a formal portrait, 1945",
      credit: "Matlubul Hassan Saiyid, via Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah1945a.jpg",
      position: "center 20%",
    },
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family", "britannica-jinnah"],
    href: "/biography",
    hrefLabel: "Read the full biography",
  },
  {
    id: "rahmat",
    name: "Rahmat (Rahmat Bai)",
    relation: "Sibling",
    lifespan: "Second child",
    summary:
      "Second of the seven children in the order of seniority recorded by the Quaid-i-Azam Academy.",
    detail:
      "The Academy lists the seven children in order and places Rahmat second, after Muhammad Ali. Dawn refers to a brother named 'Rahmat Ali', while the Academy uses the form 'Rahmat'. The published sources consulted say little about Rahmat's later life, so the name and position are left as they appear in the record.",
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family"],
  },
  {
    id: "maryam",
    name: "Maryam (Maryam Bai)",
    relation: "Sibling",
    lifespan: "Third child",
    summary: "Third of the seven children in the Academy's order of seniority.",
    detail:
      "The Life and Times lists Maryam third, between Rahmat and Ahmed Ali. Dawn likewise names Maryam among Jinnah's sisters. Biographical records about her later life are sparse in the sources consulted, and no verified public career is recorded here.",
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family"],
  },
  {
    id: "ahmed-ali-jinnah",
    name: "Ahmed Ali Jinnah",
    relation: "Sibling",
    lifespan: "Fourth child",
    summary: "One of Jinnah's younger brothers, fourth in the Academy's list of seven children.",
    detail:
      "The Academy places Ahmed Ali fourth, between Maryam and Shireen. Dawn names him among Jinnah's brothers. Unlike Muhammad Ali and Fatima, he is not a prominent public figure in the sources used here, and little verified detail about his adult life is given.",
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family"],
  },
  {
    id: "shireen",
    name: "Shireen (Shireen Bai)",
    relation: "Sibling",
    lifespan: "Fifth child",
    summary: "Fifth of the seven children in the Academy's order of seniority.",
    detail:
      "The Life and Times lists Shireen fifth, between Ahmed Ali and Fatima. Dawn includes 'Shireen' among the sisters. Biographical detail beyond her place in the family is sparse in the sources consulted.",
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family"],
  },
  {
    id: "fatima-jinnah",
    name: "Fatima Jinnah",
    relation: "Sibling · Closest political associate",
    lifespan: "1893–1967",
    summary:
      "Jinnah's youngest sister, a dental surgeon and one of his closest companions throughout the Pakistan Movement.",
    detail:
      "The Academy lists Fatima sixth among the seven children; other accounts describe her as the youngest daughter. Dawn calls her the sister closest to Jinnah, who remained 'by his side till the very end.' She qualified as a dental surgeon and later became one of her brother's most trusted political associates. She died in Karachi on 9 July 1967.",
    photo: {
      src: "/images/family/fatima-jinnah.webp",
      alt: "Portrait of Fatima Jinnah wearing a white dupatta",
      credit: "Unknown photographer, via Wikipedia",
      license: "Public domain",
      sourceUrl: "https://en.wikipedia.org/wiki/File:Fatima_jinnah1.jpg",
      position: "center 18%",
    },
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family", "nazaria-fatima-jinnah"],
  },
  {
    id: "bande-ali-jinnah",
    name: "Bande Ali Jinnah",
    relation: "Sibling",
    lifespan: "Seventh child",
    summary: "Youngest of the seven children in the Academy's order of seniority.",
    detail:
      "The Academy's Life and Times lists Bande Ali seventh and last among the children. Dawn spells the name 'Bunde Ali' and includes him among Jinnah's brothers. The sources consulted do not record a public career, and variant spellings are preserved in the note rather than resolved.",
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family"],
  },
  {
    id: "emibai-jinnah",
    name: "Emibai Jinnah",
    relation: "First wife",
    lifespan: "Married 1892",
    summary:
      "A distant cousin from Paneli whom Jinnah married in February 1892, shortly before sailing for England.",
    detail:
      "Jinnah's mother arranged the marriage to Emibai, a fourteen-year-old from Paneli, before he left to study law in London. Dawn's family fact file says she died a few weeks after he sailed, while the Academy's Life and Times places her death in 1895, during his years in England. The sources disagree on the date, so the discrepancy is noted here.",
    photo: {
      src: "/images/family/emibai-jinnah.webp",
      alt: "Earliest surviving photograph of Emibai Jinnah",
      credit: "Unknown photographer, via Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Emibai_Muhammad_Ali_Jinnah.jpg",
      position: "center 30%",
    },
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family"],
  },
  {
    id: "rattanbai-jinnah",
    name: "Rattanbai “Ruttie” Petit",
    relation: "Second wife",
    lifespan: "1900–1929",
    summary:
      "A Parsi from Bombay who converted to Islam and married Jinnah on 19 April 1918; mother of their only child, Dina.",
    detail:
      "Rattanbai Petit, known as Ruttie, was the daughter of Parsi businessman Sir Dinshaw Petit. She married Jinnah on 19 April 1918 after converting to Islam. Their daughter Dina was born in London in August 1919. The marriage later broke down, and Rattanbai died in 1929 at the age of twenty-nine, shortly after her birthday.",
    photo: {
      src: "/images/family/rattanbai-jinnah.webp",
      alt: "Portrait of Rattanbai Petit, also known as Ruttie",
      credit: "Unknown photographer, via Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Maryam_Jinnah_portrait.jpg",
      position: "center 18%",
    },
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family", "dawn-dina-obituary"],
  },
  {
    id: "dina-wadia",
    name: "Dina Wadia",
    relation: "Daughter",
    lifespan: "1919–2017",
    summary:
      "The only child of Jinnah and Rattanbai Petit; born in London and later settled in New York.",
    detail:
      "Dina was born in London in August 1919 and was Jinnah's only child. She married Neville Wadia in 1938 and had two children, Nusli and Diana. Dawn reports that she visited Pakistan only twice: in 1948 after her father's death, and in 2004. She died at her home in New York on 2 November 2017, aged 98.",
    photo: {
      src: "/images/family/dina-wadia.webp",
      alt: "Dina Wadia standing beside her father Muhammad Ali Jinnah in a garden, 1930",
      credit: "Unknown photographer, via Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dina_Wadia_with_her_father.jpg",
      position: "72% 18%",
    },
    sourceIds: ["quaid-academy-life-times", "dawn-jinnah-family", "dawn-dina-obituary"],
  },
  {
    id: "neville-wadia",
    name: "Neville Wadia",
    relation: "Dina's husband",
    summary:
      "The Parsi businessman whom Dina Wadia married in 1938; father of Nusli and Diana Wadia.",
    detail:
      "Dawn reports that Dina fell in love with and married Neville Wadia, a Parsi businessman, in 1938, against her father's wishes. The couple had two children, a son and a daughter, before divorcing. Their son Nusli later became chairman of the Wadia group.",
    sourceIds: ["dawn-jinnah-family", "dawn-dina-obituary"],
  },
  {
    id: "nusli-wadia",
    name: "Nusli Wadia",
    relation: "Grandson",
    summary:
      "Son of Dina and Neville Wadia and a grandson of Muhammad Ali Jinnah; chairman of the Wadia group.",
    detail:
      "Dawn's obituary of Dina Wadia identifies Nusli N. Wadia as her son and chairman of the Wadia group. He is a grandson of Jinnah and, with his wife Maureen, father of Ness and Jehangir Wadia.",
    sourceIds: ["dawn-jinnah-family", "dawn-dina-obituary"],
  },
  {
    id: "diana-wadia",
    name: "Diana Wadia",
    relation: "Granddaughter",
    summary: "Daughter of Dina and Neville Wadia; named among Dina's surviving children in 2017.",
    detail:
      "Dawn's report on Dina Wadia's death in November 2017 names her daughter Diana N. Wadia among her surviving children, alongside her son Nusli. She is a granddaughter of Muhammad Ali Jinnah.",
    sourceIds: ["dawn-dina-obituary"],
  },
  {
    id: "ness-wadia",
    name: "Ness Wadia",
    relation: "Great-grandson",
    summary:
      "Son of Nusli and Maureen Wadia; one of two great-grandsons of Jinnah named in the family record.",
    detail:
      "Dawn's family fact file records that Dina Wadia had two grandsons, Ness and Jehangir Wadia, through her son Nusli and his wife Maureen. From Jinnah's side of the family, they are great-grandsons.",
    photo: {
      src: "/images/family/ness-wadia.webp",
      alt: "Ness Wadia in a light suit and sunglasses",
      credit: "Bollywood Hungama, via Wikimedia Commons",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ness_Wadia_CN_Wadia_Cup_(cropped).jpg",
      position: "center 15%",
    },
    sourceIds: ["dawn-jinnah-family", "dawn-dina-obituary"],
  },
  {
    id: "jehangir-wadia",
    name: "Jehangir Wadia",
    relation: "Great-grandson",
    summary:
      "Son of Nusli and Maureen Wadia; the second of Jinnah's great-grandsons named in the family record.",
    detail:
      "Dawn's family fact file names Ness and Jehangir Wadia as the grandsons of Dina Wadia and sons of Nusli and Maureen Wadia. A 2017 Dawn report spells the name 'Jeh Wadia' in its list of survivors; both forms appear in the sources.",
    sourceIds: ["dawn-jinnah-family", "dawn-dina-obituary"],
  },
] as const satisfies ReadonlyArray<FamilyMember>;

export const FAMILY_GENERATIONS = [
  {
    id: "parents",
    label: "The parents",
    kicker: "Generation 1",
    description:
      "Jinnahbhai Poonja and Mithibai married in 1874 and moved to Karachi, where their eldest son was born in 1876.",
    memberIds: ["jinnahbhai-poonja", "mithibai"],
  },
  {
    id: "children",
    label: "The seven children",
    kicker: "Generation 2",
    description:
      "Seven children in the order recorded by the Quaid-i-Azam Academy: Muhammad Ali, Rahmat, Maryam, Ahmed Ali, Shireen, Fatima, and Bande Ali.",
    memberIds: [
      "muhammad-ali-jinnah",
      "rahmat",
      "maryam",
      "ahmed-ali-jinnah",
      "shireen",
      "fatima-jinnah",
      "bande-ali-jinnah",
    ],
  },
  {
    id: "marriages",
    label: "The marriages",
    kicker: "Muhammad Ali's household",
    description:
      "Jinnah married Emibai in 1892 before sailing to England, and Rattanbai Petit in 1918; she converted to Islam and their daughter was born in 1919.",
    memberIds: ["emibai-jinnah", "rattanbai-jinnah"],
  },
  {
    id: "daughter",
    label: "Daughter and son-in-law",
    kicker: "Generation 3",
    description:
      "Dina, Jinnah's only child, was born in London in 1919 and married Neville Wadia in 1938.",
    memberIds: ["dina-wadia", "neville-wadia"],
  },
  {
    id: "grandchildren",
    label: "Grandchildren",
    kicker: "Generation 4",
    description:
      "Nusli and Diana, the two children of Dina and Neville Wadia, both surviving their mother in 2017.",
    memberIds: ["nusli-wadia", "diana-wadia"],
  },
  {
    id: "great-grandchildren",
    label: "Great-grandchildren",
    kicker: "Generation 5",
    description:
      "Ness and Jehangir Wadia, sons of Nusli and Maureen Wadia, are recorded as Jinnah's great-grandsons.",
    memberIds: ["ness-wadia", "jehangir-wadia"],
  },
] as const satisfies ReadonlyArray<FamilyGeneration>;

export const FAMILY_MEMBER_COUNT = FAMILY_MEMBERS.length;
