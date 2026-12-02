import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { LESSONS_PATH } from "@/lib/lessons";
import { uploadManager } from "@/lib/uploadManager";
import type { LessonForm } from "@/schemas/lesson";
import type { StagedFile } from "@/types/lesson";

const orUndefined = (value: string): string | undefined => value || undefined;

/** Hands the save to the background upload queue and returns to the list; the queue toasts progress and errors. */
export const useSaveLesson = (lessonId: string | null) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return (form: LessonForm, staged: StagedFile[]): void => {
    uploadManager.enqueue({
      lessonPayload: {
        lessonId,
        gradeLevelId: lessonId ? undefined : orUndefined(form.gradeLevelId),
        curriculumNodeId: orUndefined(form.curriculumNodeId),
        subjectId: orUndefined(form.subjectId),
        termId: orUndefined(form.termId),
        title: form.title,
        description: orUndefined(form.description),
        isPublished: form.isPublished,
        existingMaterialIds: staged.flatMap((s) => (s.status === "done" && s.materialId ? [s.materialId] : [])),
      },
      pendingFiles: staged.flatMap((s) => (s.status === "queued" && s.file ? [{ file: s.file, name: s.name }] : [])),
      onSaved: () => void queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.LESSONS }),
    });
    navigate(LESSONS_PATH);
  };
};
