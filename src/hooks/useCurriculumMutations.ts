import { useMutation, useQueryClient } from "@tanstack/react-query";

import { curriculumApi } from "@/api/academic";
import { useCrudMutations } from "@/hooks/useCrudMutations";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { CurriculumLessonInput } from "@/types/academic";

export const useCurriculumMutations = () => {
  const queryClient = useQueryClient();
  const crud = useCrudMutations(curriculumApi, ACADEMIC_QUERY_KEY.CURRICULUM, "Curriculum item");

  const addLesson = useMutation({
    mutationFn: (input: CurriculumLessonInput) => curriculumApi.addLesson(input),
    onSuccess: (response) => {
      toast.success("Lesson added", response.data.data.title);
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.CURRICULUM });
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.LESSONS });
    },
    onError: toastApiError("Could not add the lesson"),
  });

  return { ...crud, addLesson };
};
