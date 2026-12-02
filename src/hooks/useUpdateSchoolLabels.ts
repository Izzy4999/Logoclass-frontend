import { useMutation, useQueryClient } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { SchoolLabels } from "@/types/academic";

export const useUpdateSchoolLabels = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (labels: SchoolLabels) => tenantsApi.updateMe({ labels }),
    onSuccess: () => {
      toast.success("Labels saved");
      queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.TENANT_ME });
    },
    onError: toastApiError("Could not save the labels"),
  });
};
