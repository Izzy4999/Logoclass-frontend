import { z } from "zod";

import { LESSON_NOTE_MAX_CHARS, MAX_GENERATED_QUESTIONS } from "@/lib/teacher-tools";

export const lessonNoteSchema = z.object({
  content: z.string().max(LESSON_NOTE_MAX_CHARS, `At most ${LESSON_NOTE_MAX_CHARS} characters`),
});
export type LessonNoteForm = z.infer<typeof lessonNoteSchema>;

export const generateQuestionsSchema = z.object({
  type: z.enum(["MCQ", "TRUE_FALSE", "SHORT_ANSWER"]),
  count: z
    .number({ message: "Enter a number" })
    .int("Whole numbers only")
    .min(1, "At least 1")
    .max(MAX_GENERATED_QUESTIONS, `At most ${MAX_GENERATED_QUESTIONS}`),
});
export type GenerateQuestionsForm = z.infer<typeof generateQuestionsSchema>;

/** Options are one per line; a choice question's answer must be one of them. */
export const bankQuestionSchema = z
  .object({
    hasOptions: z.boolean(),
    question: z.string().trim().min(1, "Enter the question"),
    options: z.string(),
    answer: z.string().trim().min(1, "Enter the answer"),
    explanation: z.string().trim(),
  })
  .superRefine((form, ctx) => {
    if (!form.hasOptions) return;
    const options = form.options.split("\n").map((o) => o.trim()).filter(Boolean);
    if (options.length < 2) ctx.addIssue({ code: "custom", path: ["options"], message: "At least two options, one per line" });
    else if (!options.includes(form.answer)) ctx.addIssue({ code: "custom", path: ["answer"], message: "Must match one of the options" });
  });
export type BankQuestionForm = z.infer<typeof bankQuestionSchema>;
