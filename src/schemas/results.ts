import { z } from "zod";

import {
  DECIMAL_2DP,
  MAX_COMMENT_LENGTH,
  MAX_GRADE_BANDS,
  MAX_REASON_LENGTH,
  WEIGHTS_WHOLE,
} from "@/lib/results";

const NAME_MAX = 60;
const GRADE_MAX = 5;
const REMARK_MAX = 40;
const DECIMAL_MESSAGE = "Use a number with at most two decimal places";

const decimal = z.string().trim().regex(DECIMAL_2DP, DECIMAL_MESSAGE);

export const assessmentComponentSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(NAME_MAX),
  maxScore: decimal.refine((v) => Number(v) > 0, "Must be more than 0"),
  weight: decimal.refine((v) => Number(v) > 0 && Number(v) <= WEIGHTS_WHOLE, `Between 0 and ${WEIGHTS_WHOLE}`),
  order: z.string().trim().regex(/^\d*$/, "Whole number"),
});
export type AssessmentComponentForm = z.infer<typeof assessmentComponentSchema>;

const GRADE_POINT = /^(10(\.0{1,2})?|\d(\.\d{1,2})?)$/;

export const gradeScaleSchema = z
  .object({
    bands: z
      .array(
        z.object({
          grade: z.string().trim().min(1, "Grade is required").max(GRADE_MAX),
          minScore: decimal.refine((v) => Number(v) <= WEIGHTS_WHOLE, `At most ${WEIGHTS_WHOLE}`),
          remark: z.string().trim().max(REMARK_MAX),
          gradePoint: z.string().trim().regex(GRADE_POINT, "0 to 10, up to 2 decimals").or(z.literal("")),
        }),
      )
      .min(1, "Add at least one band")
      .max(MAX_GRADE_BANDS),
  })
  .superRefine(({ bands }, ctx) => {
    if (!bands.some((b) => Number(b.minScore) === 0)) {
      ctx.addIssue({ code: "custom", path: ["bands"], message: "One band must start at 0 so every total gets a grade" });
    }
    const withPoints = bands.filter((b) => b.gradePoint !== "").length;
    if (withPoints > 0 && withPoints < bands.length) {
      ctx.addIssue({ code: "custom", path: ["bands"], message: "Give every band a grade point, or none" });
    }
    const seen = new Set<string>();
    bands.forEach((band, i) => {
      const key = Number(band.minScore).toFixed(2);
      if (seen.has(key)) {
        ctx.addIssue({ code: "custom", path: ["bands", i, "minScore"], message: "Another band starts here" });
      }
      seen.add(key);
    });
  });
export type GradeScaleForm = z.infer<typeof gradeScaleSchema>;

export const commentsSchema = z.object({
  teacherComment: z.string().trim().max(MAX_COMMENT_LENGTH),
  principalComment: z.string().trim().max(MAX_COMMENT_LENGTH),
});
export type CommentsForm = z.infer<typeof commentsSchema>;

export const correctionSchema = z
  .object({
    status: z.enum(["SCORED", "ABSENT", "EXEMPT"]),
    score: z.string().trim(),
    reason: z.string().trim().min(1, "Say why the published score changes").max(MAX_REASON_LENGTH),
    maxScore: z.string(),
  })
  .superRefine((form, ctx) => {
    if (form.status !== "SCORED") return;
    if (!DECIMAL_2DP.test(form.score)) {
      ctx.addIssue({ code: "custom", path: ["score"], message: DECIMAL_MESSAGE });
    } else if (Number(form.score) > Number(form.maxScore)) {
      ctx.addIssue({ code: "custom", path: ["score"], message: `Out of ${Number(form.maxScore)}` });
    }
  });
export type CorrectionForm = z.infer<typeof correctionSchema>;

/** Cells keyed `studentId:componentId`; each holds a score, ABS, EX, or nothing yet. */
export const scoreGridSchema = (maxByComponent: ReadonlyMap<string, number>) =>
  z.object({ cells: z.record(z.string(), z.string()) }).superRefine(({ cells }, ctx) => {
    for (const [key, raw] of Object.entries(cells)) {
      const value = raw.trim().toUpperCase();
      if (value === "" || value === "ABS" || value === "EX") continue;
      const max = maxByComponent.get(key.split(":")[1]) ?? 0;
      if (!DECIMAL_2DP.test(value)) {
        ctx.addIssue({ code: "custom", path: ["cells", key], message: "Type a score, ABS or EX" });
      } else if (Number(value) > max) {
        ctx.addIssue({ code: "custom", path: ["cells", key], message: `Out of ${max}` });
      }
    }
  });
export type ScoreGridForm = { cells: Record<string, string> };
