import { z } from "zod";

const whole = z.string().trim().regex(/^\d*$/, "Whole number");
const percent = z
  .string()
  .trim()
  .regex(/^(\d{1,3}(\.\d{1,2})?)?$/, "0 to 100")
  .refine((v) => v === "" || Number(v) <= 100, "0 to 100");

export const deliverySchema = z
  .object({
    mode: z.enum(["COHORT", "ROLLING", "SELF_PACED"]),
    lengthDays: whole,
    minLessonsPct: whole.refine((v) => v !== "" && Number(v) <= 100, "0 to 100"),
    minAverageScore: percent,
    minAttendancePct: whole.refine((v) => v === "" || Number(v) <= 100, "0 to 100"),
  })
  .superRefine((form, ctx) => {
    if (form.mode !== "COHORT" && (form.lengthDays === "" || Number(form.lengthDays) < 1)) {
      ctx.addIssue({ code: "custom", path: ["lengthDays"], message: "Rolling and self-paced need a length in days" });
    }
  });
export type DeliveryForm = z.infer<typeof deliverySchema>;

export const unlockRuleSchema = z
  .object({
    unlockRule: z.enum(["OPEN", "SEQUENTIAL", "ON_DATE", "DAYS_AFTER_START", "MIN_SCORE"]),
    unlockAt: z.string(),
    unlockAfterDays: whole,
    unlockMinScore: percent,
  })
  .superRefine((form, ctx) => {
    if (form.unlockRule === "ON_DATE" && !form.unlockAt) ctx.addIssue({ code: "custom", path: ["unlockAt"], message: "Pick a date" });
    if (form.unlockRule === "DAYS_AFTER_START" && form.unlockAfterDays === "")
      ctx.addIssue({ code: "custom", path: ["unlockAfterDays"], message: "How many days" });
    if (form.unlockRule === "MIN_SCORE" && form.unlockMinScore === "")
      ctx.addIssue({ code: "custom", path: ["unlockMinScore"], message: "Minimum score" });
  });
export type UnlockRuleForm = z.infer<typeof unlockRuleSchema>;

export const enrolLearnerSchema = z.object({
  studentId: z.string().min(1, "Choose a learner"),
  classId: z.string(),
});
export type EnrolLearnerForm = z.infer<typeof enrolLearnerSchema>;

export const verifyCertificateSchema = z.object({
  code: z.string().trim().regex(/^[0-9a-fA-F\-\s]{32,48}$/, "Enter the 32-character code printed on the certificate"),
});
export type VerifyCertificateForm = z.infer<typeof verifyCertificateSchema>;
