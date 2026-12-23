import { z } from "zod";

import { contentImageSchema, imageCreditSchema } from "@/schemas/historical-content.schema";

export const speechAudioSchema = z.object({
  title: z.string().min(1),
  durationLabel: z.string().min(1),
  embedUrl: z.url(),
  sourceUrl: z.url(),
  credit: z.string().min(1),
  note: z.string().min(1),
});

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
  audio: speechAudioSchema.optional(),
  sourceIds: z.array(z.string().min(1)).min(1),
  image: contentImageSchema.optional(),
  imageCredit: imageCreditSchema.optional(),
});

export type SpeechAudio = z.infer<typeof speechAudioSchema>;
export type Speech = z.infer<typeof speechSchema>;
