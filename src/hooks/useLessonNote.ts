import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { teacherToolsApi } from "@/api/teacher-tools";
import { toastApiError } from "@/lib/api-error";
import { lessonNoteKey } from "@/lib/teacher-tools";
import { toast } from "@/lib/toast";

export const useLessonNote = (lessonId: string, enabled: boolean) =>
  useQuery({
    queryKey: lessonNoteKey(lessonId),
    queryFn: async () => (await teacherToolsApi.lessonNote(lessonId)).data.data,
    enabled,
  });

export const useSaveLessonNote = (lessonId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: string) => (await teacherToolsApi.saveLessonNote(lessonId, content)).data.data,
    onSuccess: (note) => {
      queryClient.setQueryData(lessonNoteKey(lessonId), note);
      toast.success("Lesson note saved");
    },
    onError: toastApiError("Could not save the lesson note"),
  });
};

/** Drafts are not saved: each one uses the school's AI credits, and the teacher edits before saving. */
export const useDraftLessonNote = (lessonId: string) =>
  useMutation({
    mutationFn: async () => (await teacherToolsApi.draftLessonNote(lessonId)).data.data.draft,
    onError: toastApiError("The AI could not draft a lesson note"),
  });
