import { z } from "zod";

const MAX_CREDIT_LOAD = 100;
const wholeNumber = z.string().trim().regex(/^\d+$/, "Whole number");

export const registerCoursesSchema = z.object({ subjectIds: z.array(z.string()) });
export type RegisterCoursesForm = z.infer<typeof registerCoursesSchema>;

export const registrationSettingsSchema = z
  .object({
    opensAt: z.string().min(1, "Opening date is required"),
    closesAt: z.string().min(1, "Closing date is required"),
    minCreditLoad: wholeNumber.refine((v) => Number(v) <= MAX_CREDIT_LOAD, `At most ${MAX_CREDIT_LOAD}`),
    maxCreditLoad: wholeNumber.refine((v) => Number(v) >= 1 && Number(v) <= MAX_CREDIT_LOAD, `Between 1 and ${MAX_CREDIT_LOAD}`),
  })
  .refine((f) => new Date(f.closesAt) > new Date(f.opensAt), { path: ["closesAt"], message: "Must be after the opening date" })
  .refine((f) => Number(f.minCreditLoad) <= Number(f.maxCreditLoad), { path: ["maxCreditLoad"], message: "Must not be below the minimum" });
export type RegistrationSettingsForm = z.infer<typeof registrationSettingsSchema>;

export const courseOfferingSchema = z.object({
  subjectId: z.string().min(1, "Course is required"),
  gradeLevelId: z.string().min(1, "Level is required"),
  programmeId: z.string(),
  semester: z.string().min(1, "Semester is required"),
  isRequired: z.boolean(),
});
export type CourseOfferingForm = z.infer<typeof courseOfferingSchema>;

export const coursePrerequisiteSchema = z
  .object({
    subjectId: z.string().min(1, "Course is required"),
    prerequisiteId: z.string().min(1, "Prerequisite is required"),
  })
  .refine((f) => f.subjectId !== f.prerequisiteId, { path: ["prerequisiteId"], message: "A course cannot require itself" });
export type CoursePrerequisiteForm = z.infer<typeof coursePrerequisiteSchema>;
