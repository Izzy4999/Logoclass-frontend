import { useMutation, useQueryClient } from "@tanstack/react-query";

import { academicSetupApi } from "@/api/academic";
import { ACADEMIC_QUERY_KEY, appliedTemplateDetail, INSTITUTION_TYPE_LABEL } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { ApplyTemplateInput } from "@/types/academic";

export const useApplyTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ApplyTemplateInput) => academicSetupApi.applyTemplate(input),
    onSuccess: (response) => {
      const { institutionType, levelsCreated, coursesCreated } = response.data.data;
      toast.success(`${INSTITUTION_TYPE_LABEL[institutionType]} template applied`, appliedTemplateDetail(levelsCreated, coursesCreated));
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.TENANT_ME });
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.GRADE_LEVELS });
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.SUBJECTS });
    },
    onError: toastApiError("Could not apply the template"),
  });
};
