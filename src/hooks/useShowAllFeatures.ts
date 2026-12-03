import { useMutation, useQueryClient } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";

/** Whether the school sees every menu and field, or only those that fit its institution type. */
export const useShowAllFeatures = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (showAllFeatures: boolean) => tenantsApi.updateMe({ showAllFeatures }),
    onSuccess: (_res, showAllFeatures) => {
      void queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.TENANT_ME });
      toast.success(showAllFeatures ? "Every menu is now shown" : "Menus now follow your school type");
    },
    onError: toastApiError("Could not change which menus are shown"),
  });
};
