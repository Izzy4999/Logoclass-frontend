import { useMutation, useQueryClient } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";

const TENANT_QUERY_KEY = ["tenant-me"] as const;

/** The school's confirmation that it holds consent to record its live classes. */
export const useRecordingConsent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (recordingConsent: boolean) => tenantsApi.updateMe({ recordingConsent }),
    onSuccess: (_res, recordingConsent) => {
      void queryClient.invalidateQueries({ queryKey: TENANT_QUERY_KEY });
      toast.success(recordingConsent ? "Class recording consent recorded" : "Class recording consent withdrawn");
    },
    onError: toastApiError("Could not update recording consent"),
  });
};
