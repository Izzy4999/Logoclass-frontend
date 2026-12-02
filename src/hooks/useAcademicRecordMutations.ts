import { classesApi, gradeLevelsApi, subjectsApi } from "@/api/classes";
import { useCrudMutations } from "@/hooks/useCrudMutations";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";

export const useGradeLevelMutations = () => {
  const { labels } = useSchoolLabels();
  return useCrudMutations(
    { create: gradeLevelsApi.create, update: gradeLevelsApi.update, remove: gradeLevelsApi.delete },
    ACADEMIC_QUERY_KEY.GRADE_LEVELS,
    labels.level.singular,
  );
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
