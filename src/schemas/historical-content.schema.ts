import { z } from "zod";

export const verificationStatusSchema = z.enum([
  "verified-primary",
  "verified-secondary",
  "corroborated",
  "disputed",
  "unverified",
]);

export const historySourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  author: z.string().optional(),
  institution: z.string().min(1),
  shortLabel: z.string().min(1).optional(),
  url: z.url(),
  publishedDate: z.string().optional(),
  accessDate: z.iso.date(),
  type: z.enum(["primary", "secondary", "archive"]),
  verificationStatus: verificationStatusSchema,
  notes: z.string().optional(),
});

export const imageCreditSchema = z.object({
  sourceTitle: z.string().min(1),
  author: z.string().min(1),
  institution: z.string().min(1),
  license: z.string().min(1),
  licenseUrl: z.url().optional(),
  sourceUrl: z.url(),
  modifications: z.string().optional(),
});

export const contentImageSchema = z.object({
  src: z.string().startsWith("/"),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const journeyChapterSchema = z.object({
  id: z.string().min(1),
  number: z.string().regex(/^\d{2}$/),
  title: z.string().min(1),
  period: z.string().min(1),
  summary: z.string().min(1),
  note: z.string().optional(),
  image: contentImageSchema,
  imageCredit: imageCreditSchema,
  href: z.string().startsWith("/"),
  sourceIds: z.array(z.string().min(1)).min(1),
});

export const timelineEventSchema = z.object({
  id: z.string().min(1),
  year: z.string().regex(/^\d{4}$/),
  dateLabel: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
  relatedIds: z.array(z.string().min(1)),
});

export const quotationCategorySchema = z.enum(["Equality", "Justice", "Unity", "Welfare"]);

export const quotationSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  category: quotationCategorySchema,
  attribution: z.literal("Muhammad Ali Jinnah"),
  context: z.string().min(1),
  dateLabel: z.string().min(1),
  sourceId: z.string().min(1),
  sourceUrl: z.url(),
});

export type HistorySource = z.infer<typeof historySourceSchema>;
export type ImageCredit = z.infer<typeof imageCreditSchema>;
export type ContentImage = z.infer<typeof contentImageSchema>;
export type JourneyChapter = z.infer<typeof journeyChapterSchema>;
export type TimelineEvent = z.infer<typeof timelineEventSchema>;
export type QuotationCategory = z.infer<typeof quotationCategorySchema>;
export type Quotation = z.infer<typeof quotationSchema>;
