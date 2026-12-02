import { useMutation, useQueryClient } from "@tanstack/react-query";

import { guardiansApi } from "@/api/guardians";
import { toastApiError } from "@/lib/api-error";
import { GUARDIAN_QUERY_KEY } from "@/lib/guardians";
import { toast } from "@/lib/toast";
import { ALERT_CHANNEL_LABEL } from "@/lib/parent-alerts";
import type { GuardianInput, ParentAlertChannel } from "@/types/guardian";

export const useGuardianMutations = (studentId: string) => {
  const queryClient = useQueryClient();
  const refresh = (): Promise<void> =>
    queryClient.invalidateQueries({ queryKey: GUARDIAN_QUERY_KEY.forStudent(studentId) });

  const add = useMutation({
    mutationFn: (input: GuardianInput) => guardiansApi.add(studentId, input),
    onSuccess: async (_res, input) => {
      toast.success("Guardian added", `A confirmation link was emailed to ${input.email}.`);
      await refresh();
    },
    onError: toastApiError("Could not add the guardian"),
  });

  const remove = useMutation({
    mutationFn: (guardianId: string) => guardiansApi.remove(studentId, guardianId),
    onSuccess: async () => {
      toast.success("Guardian removed", "They can no longer see this pupil.");
      await refresh();
    },
    onError: toastApiError("Could not remove the guardian"),
  });

  const setAlertChannel = useMutation({
    mutationFn: ({ guardianId, channel }: { guardianId: string; channel: ParentAlertChannel }) =>
      guardiansApi.setAlertChannel(studentId, guardianId, channel),
    onSuccess: async (_res, { channel }) => {
      toast.success("Alerts updated", channel === "OFF" ? "This guardian gets no alerts." : `Alerts go by ${ALERT_CHANNEL_LABEL[channel]}.`);
      await refresh();
    },
    onError: toastApiError("Could not change the alert channel"),
  });

  return { add, remove, setAlertChannel };
};
