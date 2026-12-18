import { z } from "zod";

import { contentImageSchema, imageCreditSchema } from "@/schemas/historical-content.schema";

export const artifactCategorySchema = z.enum([
  "Photography",
  "Letters & Correspondence",
  "Newspapers",
  "Political Documents",
  "Historical Maps",
  "Personal Artifacts",
]);

export const museumArtifactSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  category: artifactCategorySchema,
  dateLabel: z.string().min(1),
  description: z.string().min(1),
  image: contentImageSchema,
  credit: imageCreditSchema,
  sourceIds: z.array(z.string().min(1)).min(1),
});

export type ArtifactCategory = z.infer<typeof artifactCategorySchema>;
export type MuseumArtifact = z.infer<typeof museumArtifactSchema>;
