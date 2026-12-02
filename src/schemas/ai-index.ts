import { z } from "zod";

import { SEARCH_QUERY_MAX_CHARS } from "@/lib/ai-index";

export const passageSearchSchema = z.object({
  q: z.string().trim().min(1, "Type what you are looking for").max(SEARCH_QUERY_MAX_CHARS, "Keep it shorter"),
});
export type PassageSearchForm = z.infer<typeof passageSearchSchema>;

export const transcriptFilterSchema = z.object({
  filter: z.string().max(SEARCH_QUERY_MAX_CHARS, "Keep it shorter"),
});
export type TranscriptFilterForm = z.infer<typeof transcriptFilterSchema>;
