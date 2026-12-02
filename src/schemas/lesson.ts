import { z } from "zod";

import type { SchoolLabels } from "@/types/academic";

/** Mirrors the server: a lesson sits under at least one of a level, a subject or a curriculum item. */
export const buildLessonSchema = (labels: SchoolLabels) =>
  z
    .object({
      gradeLevelId: z.string(),
      subjectId: z.string(),
      curriculumNodeId: z.string(),
      termId: z.string(),
      title: z.string().trim().min(1, "Title is required"),
      description: z.string().trim(),
      isPublished: z.boolean(),
    })
    .refine((v) => Boolean(v.gradeLevelId || v.subjectId || v.curriculumNodeId), {
      message: `Choose a ${labels.level.singular.toLowerCase()}, a ${labels.subject.singular.toLowerCase()} or a curriculum item`,
      path: ["gradeLevelId"],
    });

export type LessonForm = z.infer<ReturnType<typeof buildLessonSchema>>;
