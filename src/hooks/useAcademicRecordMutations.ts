import { useMutation, useQueryClient } from "@tanstack/react-query";

import { classesApi, gradeLevelsApi, subjectsApi } from "@/api/classes";
import { useCrudMutations } from "@/hooks/useCrudMutations";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { GradeDeleteStudents } from "@/types/class";

export const useGradeLevelMutations = () => {
  const { labels } = useSchoolLabels();
  return useCrudMutations(
    { create: gradeLevelsApi.create, update: gradeLevelsApi.update, remove: gradeLevelsApi.delete },
    ACADEMIC_QUERY_KEY.GRADE_LEVELS,
    labels.level.singular,
  );
};

/** Deleting a level also removes its classes, so both lists refetch. */
export const useDeleteGradeLevel = () => {
  const { labels } = useSchoolLabels();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, students }: { id: string; students?: GradeDeleteStudents }) => gradeLevelsApi.delete(id, students),
    onSuccess: () => {
      toast.success(`${labels.level.singular} deleted`);
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.GRADE_LEVELS });
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.CLASSES });
    },
    onError: toastApiError(`Could not delete the ${labels.level.singular.toLowerCase()}`),
  });
};

export const useSubjectMutations = () => {
  const { labels } = useSchoolLabels();
  return useCrudMutations(
    { create: subjectsApi.create, update: subjectsApi.update, remove: subjectsApi.delete },
    ACADEMIC_QUERY_KEY.SUBJECTS,
    labels.subject.singular,
  );
};

export const useClassMutations = () => {
  const { labels } = useSchoolLabels();
  return useCrudMutations(
    { create: classesApi.create, update: classesApi.update, remove: classesApi.delete },
    ACADEMIC_QUERY_KEY.CLASSES,
    labels.class.singular,
  );
};
