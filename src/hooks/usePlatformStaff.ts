import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { platformApi } from "@/api/platform";
import { toastApiError } from "@/lib/api-error";
import { PLATFORM_QUERY_KEY } from "@/lib/platform";
import { toast } from "@/lib/toast";
import type { InviteStaffInput } from "@/schemas/platform";
import type { UpdateStaffInput } from "@/types/platform";

export const usePlatformStaff = () =>
  useQuery({ queryKey: PLATFORM_QUERY_KEY.STAFF, queryFn: platformApi.staff, select: (res) => res.data.data });

export const useInviteStaff = (onDone: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: InviteStaffInput) => platformApi.inviteStaff(input),
    onSuccess: (_res, input) => {
      toast.success("Invitation sent", `${input.email} gets a sign-in email with a temporary password.`);
      queryClient.invalidateQueries({ queryKey: PLATFORM_QUERY_KEY.STAFF });
      onDone();
    },
    onError: toastApiError("Could not invite"),
  });
};

export const useUpdateStaff = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateStaffInput }) => platformApi.updateStaff(id, input),
    onSuccess: () => {
      toast.success("Team updated");
      queryClient.invalidateQueries({ queryKey: PLATFORM_QUERY_KEY.STAFF });
    },
    onError: toastApiError("Could not update"),
  });
};
