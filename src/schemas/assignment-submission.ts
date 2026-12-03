import { z } from "zod";

export const submitWorkSchema = z.object({
  fileUrl: z
    .string()
    .trim()
    .url("Paste a full link, e.g. https://drive.google.com/…")
    .refine((value) => value.startsWith("https://"), "The link must start with https://"),
});

export type SubmitWorkForm = z.infer<typeof submitWorkSchema>;
