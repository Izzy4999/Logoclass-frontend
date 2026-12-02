import { useMutation, useQueryClient } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";
import { toastApiError } from "@/lib/api-error";
import { PLATFORM_QUERY_KEY } from "@/lib/platform";
import { toast } from "@/lib/toast";
import type { TenantStatus } from "@/types/tenant";

const STATUS_DONE: Record<TenantStatus, string> = {
  PENDING: "moved back to pending",
  ACTIVE: "is active. Its admin can sign in now.",
  SUSPENDED: "is suspended. Its users are signed out.",
  DISABLED: "is disabled.",
};

/** Approve, suspend, disable or restore a school; the Overview and school queries refetch. */
export const useSchoolStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ tenantId, status }: { tenantId: string; status: TenantStatus; name: string }) =>
      tenantsApi.updateStatus(tenantId, status),
    onSuccess: (_res, { tenantId, status, name }) => {
      toast.success(`${name} ${STATUS_DONE[status]}`);
      queryClient.invalidateQueries({ queryKey: PLATFORM_QUERY_KEY.OVERVIEW });
      queryClient.invalidateQueries({ queryKey: ["tenants", tenantId] });
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
    },
    onError: toastApiError("Could not change the school's status"),
  });
};
