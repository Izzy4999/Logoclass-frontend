import { useMutation, useQueryClient } from "@tanstack/react-query";

import { aiIndexApi } from "@/api/ai-index";
import { AI_SOURCES_QUERY_KEY } from "@/lib/ai-index";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";

/** The "AI can use this" switch on one of a lesson's materials. */
export const useMaterialAiUsage = (lessonId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ materialId, aiUsable }: { materialId: string; aiUsable: boolean }) =>
      aiIndexApi.setAiUsage(materialId, aiUsable),
    onSuccess: (_res, { aiUsable }) => {
      void queryClient.invalidateQueries({ queryKey: AI_SOURCES_QUERY_KEY(lessonId) });
      toast.success(aiUsable ? "The AI can now use this material" : "The AI no longer uses this material");
    },
    onError: toastApiError("Could not change the AI setting"),
  });
};
