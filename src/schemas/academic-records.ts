import { z } from "zod";

import { MAX_REISSUE_REASON } from "@/lib/academic-records";

export const standingRuleSchema = z.object({
  minGoodStandingCgpa: z.string().trim().regex(/^(10(\.0{1,2})?|\d(\.\d{1,2})?)$/, "0 to 10, up to 2 decimals"),
});
export type StandingRuleForm = z.infer<typeof standingRuleSchema>;

export const issueTranscriptSchema = z.object({
  reason: z.string().trim().max(MAX_REISSUE_REASON),
});
export type IssueTranscriptForm = z.infer<typeof issueTranscriptSchema>;
