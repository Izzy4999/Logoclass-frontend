import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { feeGateApi } from "@/api/payments";
import { toastApiError } from "@/lib/api-error";
import { FEES_QUERY_KEY } from "@/lib/fees";
import { toast } from "@/lib/toast";

export const useFeeSettings = () => {
  const queryClient = useQueryClient();
  const settings = useQuery({
    queryKey: FEES_QUERY_KEY.SETTINGS,
    queryFn: () => feeGateApi.settings(),
    select: (response) => response.data.data,
  });
  const save = useMutation({
    mutationFn: (gateReportCards: boolean) => feeGateApi.saveSettings({ gateReportCards }),
    onSuccess: (res) => {
      queryClient.setQueryData(FEES_QUERY_KEY.SETTINGS, res);
      toast.success(
        res.data.data.gateReportCards ? "Report cards now wait for fees" : "Report cards no longer wait for fees",
      );
    },
    onError: toastApiError("Could not save the fee setting"),
  });
  return { settings, save };
};

export const useFeeGateOverride = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { studentId: string; termId: string; reason: string }) => feeGateApi.override(input),
    onSuccess: async (res) => {
      const { student } = res.data.data;
      toast.success("Report card unlocked", `${student.firstName} ${student.lastName} can open this term's report card.`);
      await queryClient.invalidateQueries({ queryKey: ["fee-gate-overrides"] });
    },
    onError: toastApiError("Could not unlock the report card"),
  });
};
