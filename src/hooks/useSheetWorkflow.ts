import { useMutation, useQueryClient } from "@tanstack/react-query";

import { resultSheetsApi } from "@/api/results";
import { toastApiError } from "@/lib/api-error";
import { RESULTS_QUERY_KEY } from "@/lib/results";
import { toast } from "@/lib/toast";

/** Approve, reopen and publish: each refreshes the grid, the sheet list and the report cards. */
export const useSheetWorkflow = () => {
  const queryClient = useQueryClient();
  const refresh = () =>
    Promise.all(
      [RESULTS_QUERY_KEY.SHEETS, RESULTS_QUERY_KEY.TERM_REPORTS].map((queryKey) =>
        queryClient.invalidateQueries({ queryKey }),
      ),
    );

  const approve = useMutation({
    mutationFn: resultSheetsApi.approve,
    onSuccess: () => {
      toast.success("Sheet approved");
      return refresh();
    },
    onError: toastApiError("Could not approve the sheet"),
  });

  const reopen = useMutation({
    mutationFn: resultSheetsApi.reopen,
    onSuccess: () => {
      toast.success("Sheet sent back to draft");
      return refresh();
    },
    onError: toastApiError("Could not reopen the sheet"),
  });

  const publish = useMutation({
    mutationFn: resultSheetsApi.publish,
    onSuccess: () => {
      toast.success("Results published", "Students can now see their report cards.");
      return refresh();
    },
    onError: toastApiError("Could not publish the results"),
  });

  const correct = useMutation({
    mutationFn: resultSheetsApi.correct,
    onSuccess: () => {
      toast.success("Score corrected", "The change is in the audit log.");
      return refresh();
    },
    onError: toastApiError("Could not correct the score"),
  });

  return { approve, reopen, publish, correct };
};
