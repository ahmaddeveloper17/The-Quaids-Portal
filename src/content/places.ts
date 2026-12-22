export type HistoricalPlace = {
  id: string;
  name: string;
  region: string;
  kind: string;
  period: string;
  coordinates: readonly [number, number];
  summary: string;
  sourceIds: ReadonlyArray<string>;
};

export const HISTORICAL_PLACES = [
  {
    id: "karachi",
    name: "Karachi",
    region: "Sindh, Pakistan",
    kind: "Birthplace and final resting place",
    period: "1876 · 1947–1948",
    coordinates: [67.0011, 24.8607],
    summary:
      "Muhammad Ali Jinnah was born in Karachi in 1876. After independence he returned to the city as Governor-General, and he died there on 11 September 1948. Mazar-e-Quaid now stands as the national memorial to his life.",
    sourceIds: ["britannica-jinnah", "commons-mazar-night"],
  },
  {
    id: "bombay",
    name: "Bombay",
    region: "Maharashtra, India",
    kind: "Legal and political base",
    period: "1896–1947",
    coordinates: [72.8777, 19.076],
    summary:
      "After returning from London, Jinnah built a legal practice in Bombay and made the city his political base for decades. It was also the setting for his 1944 negotiations with Mohandas Gandhi.",
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
  },
  {
    id: "london",
    name: "London",
    region: "England",
    kind: "Legal education",
    period: "1892–1896",
    coordinates: [-0.1278, 51.5074],
    summary:
      "Jinnah trained as a barrister at Lincoln's Inn in London and was called to the bar in 1895. His time in the imperial capital shaped the legal and constitutional idiom of his later career.",
    sourceIds: ["bbc-jinnah", "britannica-jinnah"],
  },
  {
    id: "dhaka",
    name: "Dhaka",
    region: "Bengal",
    kind: "Founding of the Muslim League",
    period: "1906",
    coordinates: [90.4125, 23.8103],
    summary:
      "The All-India Muslim League was founded at Dhaka in December 1906. Jinnah joined the organisation in 1913 and later led it to the demand for a separate Muslim homeland.",
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
  },
  {
    id: "lucknow",
    name: "Lucknow",
    region: "United Provinces",
    kind: "Congress–League agreement",
    period: "1916",
    coordinates: [80.9462, 26.8467],
    summary:
      "The Congress and the Muslim League held joint sessions at Lucknow in 1916 and concluded the Lucknow Pact. Jinnah was elected president of the League in the same year.",
    sourceIds: ["britannica-jinnah", "bbc-jinnah"],
  },
  {
    id: "lahore",
    name: "Lahore",
    region: "Punjab",
    kind: "Lahore Resolution",
    period: "1940",
    coordinates: [74.3587, 31.5204],
    summary:
      "At its session in Lahore on 22–24 March 1940, the All-India Muslim League adopted the resolution demanding independent states in the Muslim-majority regions of India. The city became synonymous with the League's central political demand.",
    sourceIds: ["na-gazette-2013", "britannica-jinnah"],
  },
  {
    id: "delhi",
    name: "Delhi",
    region: "British India",
    kind: "Imperial capital and negotiations",
    period: "1911–1947",
    coordinates: [77.209, 28.6139],
    summary:
      "As the capital of British India, Delhi was the stage for constitutional negotiations, the Cabinet Mission, and the final transfer of power. Jinnah's political career repeatedly returned to the city's assembly rooms and government houses.",
    sourceIds: ["britannica-jinnah", "na-parliamentary-history"],
  },
  {
    id: "patna",
    name: "Patna",
    region: "Bihar",
    kind: "Muslim League session",
    period: "1938",
    coordinates: [85.1376, 25.5941],
    summary:
      "The All-India Muslim League held its 26th session at Patna in December 1938. The gathering reflected the League's growing organisational presence beyond the Muslim-majority provinces.",
    sourceIds: ["commons-patna-1938"],
  },
  {
    id: "simla",
    name: "Simla",
    region: "Punjab Hills",
    kind: "Simla Conference",
    period: "1945",
    coordinates: [77.1734, 31.1048],
    summary:
      "The Simla Conference of 1945 brought the viceroy, the Congress, and the Muslim League together in the summer capital. The talks failed to produce an agreed constitutional formula, and the political impasse continued.",
    sourceIds: ["britannica-jinnah", "na-parliamentary-history"],
  },
] as const satisfies ReadonlyArray<HistoricalPlace>;
