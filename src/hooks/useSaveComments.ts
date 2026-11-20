import { useMutation, useQueryClient } from "@tanstack/react-query";

import { termReportsApi } from "@/api/results";
import { toastApiError } from "@/lib/api-error";
import { RESULTS_QUERY_KEY } from "@/lib/results";
import { toast } from "@/lib/toast";

export const useSaveComments = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: termReportsApi.saveComments,
    onSuccess: () => {
      toast.success("Comments saved");
      return queryClient.invalidateQueries({ queryKey: RESULTS_QUERY_KEY.TERM_REPORTS });
    },
    onError: toastApiError("Could not save the comments"),
  });
};
