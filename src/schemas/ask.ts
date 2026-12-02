import { z } from "zod";

import { QUESTION_MAX_CHARS } from "@/lib/ask";

export const askSchema = z.object({
  question: z.string().trim().min(1, "Type your question").max(QUESTION_MAX_CHARS, "Keep it shorter"),
  target: z.enum(["lesson", "subject"]),
});
export type AskForm = z.infer<typeof askSchema>;
