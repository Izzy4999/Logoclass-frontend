import { useMutation, useQueryClient } from "@tanstack/react-query";

import { transcriptsApi } from "@/api/academic-records";
import { ACADEMIC_RECORDS_QUERY_KEY } from "@/lib/academic-records";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";

export const useIssueTranscript = (studentId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (reason: string) => transcriptsApi.issue({ studentId, ...(reason && { reason }) }),
    onSuccess: (response) => {
      toast.success("Transcript issued", `Version ${response.data.data.version}.`);
      return queryClient.invalidateQueries({ queryKey: ACADEMIC_RECORDS_QUERY_KEY.transcripts(studentId) });
    },
    onError: toastApiError("Could not issue the transcript"),
  });
};
