import { z } from "zod";

import { DAILY_LIMIT_MAX } from "@/lib/study-partner";

export const studyPartnerSettingsSchema = z.object({
  defaultHelpLevel: z.enum(["OFF", "HINTS", "FULL"]),
  dailyQuestionLimit: z
    .number({ message: "Enter a number" })
    .int("Whole numbers only")
    .min(0, "Cannot be below 0")
    .max(DAILY_LIMIT_MAX, `At most ${DAILY_LIMIT_MAX}`),
});

export type StudyPartnerSettingsForm = z.infer<typeof studyPartnerSettingsSchema>;
