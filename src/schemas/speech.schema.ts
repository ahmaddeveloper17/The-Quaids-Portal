import { z } from "zod";

import { contentImageSchema, imageCreditSchema } from "@/schemas/historical-content.schema";

export const speechSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  dateLabel: z.string().min(1),
  dateISO: z.iso.date(),
  location: z.string().min(1),
  language: z.string().min(1),
  background: z.string().min(1),
  excerpt: z.string().min(1),
  originalSourceUrl: z.url(),
  transcriptStatus: z.string().min(1),
  audioAvailable: z.boolean(),
  sourceIds: z.array(z.string().min(1)).min(1),
  image: contentImageSchema.optional(),
  imageCredit: imageCreditSchema.optional(),
});

export type Speech = z.infer<typeof speechSchema>;
