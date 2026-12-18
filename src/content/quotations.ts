import type { Quotation } from "@/types/history";

const ADDRESS_11_AUGUST_1947 = {
  attribution: "Muhammad Ali Jinnah",
  context: "Presidential Address to the First Constituent Assembly of Pakistan, Karachi",
  dateLabel: "11 August 1947",
  sourceId: "na-11-august-1947",
  sourceUrl: "https://na.gov.pk/en/content.php?id=74",
} as const;

export const QUOTATIONS = [
  {
    id: "equal-citizens",
    text: "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
    category: "Equality",
    ...ADDRESS_11_AUGUST_1947,
  },
  {
    id: "first-duty-of-government",
    text: "The first duty of a Government is to maintain law and order, so that the life, property and religious beliefs of its subjects are fully protected by the State.",
    category: "Justice",
    ...ADDRESS_11_AUGUST_1947,
  },
  {
    id: "equal-citizens-of-one-state",
    text: "We are starting with this fundamental principle that we are all citizens and equal citizens of one State.",
    category: "Unity",
    ...ADDRESS_11_AUGUST_1947,
  },
  {
    id: "masses-and-the-poor",
    text: "Now, if we want to make this great State of Pakistan happy and prosperous we should wholly and solely concentrate on the well-being of the people, and especially of the masses and the poor.",
    category: "Welfare",
    ...ADDRESS_11_AUGUST_1947,
  },
] as const satisfies ReadonlyArray<Quotation>;
