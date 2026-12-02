import { useMutation, useQueryClient } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { toastApiError } from "@/lib/api-error";
import { GUARDIAN_QUERY_KEY } from "@/lib/guardians";
import { ALERT_CHANNEL_LABEL } from "@/lib/parent-alerts";
import { toast } from "@/lib/toast";
import type { ParentAlertChannel } from "@/types/guardian";

export const useChildAlertChannel = (studentId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (channel: ParentAlertChannel) => parentPortalApi.setAlertChannel(studentId, channel),
    onSuccess: async (_res, channel) => {
      toast.success("Alerts updated", channel === "OFF" ? "You will not get absence alerts." : `Absence alerts come by ${ALERT_CHANNEL_LABEL[channel]}.`);
      await queryClient.invalidateQueries({ queryKey: GUARDIAN_QUERY_KEY.CHILDREN });
    },
    onError: toastApiError("Could not change your alerts"),
  });
};
