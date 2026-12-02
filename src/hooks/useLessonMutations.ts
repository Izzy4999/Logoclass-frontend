import { useMutation, useQueryClient } from "@tanstack/react-query";

import { lessonsApi } from "@/api/lessons";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";

export const useLessonMutations = () => {
  const queryClient = useQueryClient();
  const refresh = (): Promise<void> => queryClient.invalidateQueries({ queryKey: ACADEMIC_QUERY_KEY.LESSONS });

  const remove = useMutation({
    mutationFn: (id: string) => lessonsApi.delete(id),
    onSuccess: () => {
      toast.success("Lesson deleted");
      return refresh();
    },
    onError: toastApiError("Could not delete the lesson"),
  });

  const togglePublish = useMutation({
    mutationFn: (id: string) => lessonsApi.togglePublish(id),
    onSuccess: refresh,
    onError: toastApiError("Could not change the lesson's status"),
  });

  return { remove, togglePublish };
};
