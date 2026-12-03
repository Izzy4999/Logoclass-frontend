import { z } from "zod";

const STAGE = z.enum(["NURSERY", "PRIMARY", "JUNIOR_SECONDARY", "SENIOR_SECONDARY"]);
const FULL_WEIGHT = 100;
const TERM_COUNT = 3;
const dateField = z.string().min(1, "Pick a date");

export const quickSetupSchema = z
  .object({
    stages: z.array(STAGE).min(1, "Tick at least one stage you run"),
    arms: z
      .string()
      .regex(
        /^\s*([A-Za-z0-9]+( [A-Za-z0-9]+)*(\s*,\s*[A-Za-z0-9]+( [A-Za-z0-9]+)*){0,9})?\s*$/,
        "List up to 10 arms separated by commas, using letters and numbers, e.g. A, B, C or Gold, Silver",
      ),
    subjects: z.array(
      z.object({
        stage: STAGE,
        name: z.string().trim().min(1, "Name the subject").max(100),
        category: z.enum(["CORE", "ELECTIVE"]),
        levels: z.array(z.string()).optional(),
        selected: z.boolean(),
      }),
    ),
    year: z.object({
      name: z.string().trim().min(1, "Name the session, e.g. 2026/2027"),
      startDate: dateField,
      endDate: dateField,
      terms: z
        .array(z.object({ name: z.string().trim().min(1, "Name the term"), startDate: dateField, endDate: dateField }))
        .length(TERM_COUNT),
      currentTerm: z.number().int().min(0).max(TERM_COUNT - 1),
    }),
    gradePreset: z.string(),
    components: z
      .array(
        z.object({
          name: z.string().trim().min(1, "Name the assessment"),
          maxScore: z.number().min(1, "At least 1"),
          weight: z.number().min(0).max(FULL_WEIGHT),
        }),
      )
      .min(1, "Add at least one assessment"),
  })
  .refine((form) => form.components.reduce((sum, c) => sum + c.weight, 0) === FULL_WEIGHT, {
    path: ["components"],
    message: "Weights must add up to 100",
  });

export type QuickSetupForm = z.infer<typeof quickSetupSchema>;
