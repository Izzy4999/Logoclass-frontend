import { useMutation, useQueryClient } from "@tanstack/react-query";

import { gradeScaleApi } from "@/api/results";
import { toastApiError } from "@/lib/api-error";
import { RESULTS_QUERY_KEY } from "@/lib/results";
import { toast } from "@/lib/toast";

export const useSaveGradeScale = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: gradeScaleApi.replace,
    onSuccess: () => {
      toast.success("Grade scale saved");
      return queryClient.invalidateQueries({ queryKey: RESULTS_QUERY_KEY.GRADE_SCALE });
    },
    onError: toastApiError("Could not save the grade scale"),
  });
};
