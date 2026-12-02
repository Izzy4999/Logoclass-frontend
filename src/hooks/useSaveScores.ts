import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { resultSheetsApi } from "@/api/results";
import { RESULTS_QUERY_KEY } from "@/lib/results";
import { toast } from "@/lib/toast";
import type { ApiError } from "@/types/api";
import type { ScoreEntry, SheetKey } from "@/types/result";

const FALLBACK_MESSAGE = "Your typed scores are still on the screen. Please try again.";

/** Saves a batch of cells. On failure the caller keeps what was typed; the toast says so. */
export const useSaveScores = (key: SheetKey | null) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (entries: ScoreEntry[]) => resultSheetsApi.saveScores(key!, entries),
    onSuccess: (response) => {
      queryClient.setQueryData([...RESULTS_QUERY_KEY.GRID, key], response);
      toast.success("Scores saved");
      return queryClient.invalidateQueries({ queryKey: RESULTS_QUERY_KEY.SHEETS });
    },
    onError: (error: AxiosError<ApiError>) => {
      toast.error("Scores not saved", error.response?.data?.message ?? FALLBACK_MESSAGE);
    },
  });
};
