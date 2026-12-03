import { useMutation, useQueryClient } from "@tanstack/react-query";

import { academicSetupApi } from "@/api/academic";
import { ACADEMIC_QUERY_KEY, INSTITUTION_TYPE_LABEL } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { ApplyTemplateInput } from "@/types/academic";

export const useApplyTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ApplyTemplateInput) => academicSetupApi.applyTemplate(input),
    onSuccess: (response) => {
      const { institutionType, levelsCreated } = response.data.data;
      toast.success(
        `${INSTITUTION_TYPE_LABEL[institutionType]} template applied`,
        levelsCreated > 0 ? `${levelsCreated} levels added` : undefined,
      );
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.TENANT_ME });
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.GRADE_LEVELS });
    },
    onError: toastApiError("Could not apply the template"),
  });
};
