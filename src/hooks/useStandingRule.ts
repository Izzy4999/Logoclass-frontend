import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { academicRecordsApi } from "@/api/academic-records";
import { ACADEMIC_RECORDS_QUERY_KEY } from "@/lib/academic-records";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";

export const useStandingRule = () =>
  useQuery({
    queryKey: ACADEMIC_RECORDS_QUERY_KEY.STANDING_RULE,
    queryFn: () => academicRecordsApi.standingRule(),
    select: (response) => response.data.data,
  });

export const useSaveStandingRule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: academicRecordsApi.saveStandingRule,
    onSuccess: () => {
      toast.success("Probation line saved");
      return queryClient.invalidateQueries({ queryKey: ["academic-records"] });
    },
    onError: toastApiError("Could not save the probation line"),
  });
};
