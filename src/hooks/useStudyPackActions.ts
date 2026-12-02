import { useMutation, useQueryClient } from "@tanstack/react-query";

import { studyPackApi } from "@/api/study-pack";
import { toastApiError } from "@/lib/api-error";
import { saveBlob } from "@/lib/download";
import { STUDY_PACK_QUERY_KEY, studyPackFileName } from "@/lib/study-pack";
import { toast } from "@/lib/toast";

/** Ask for a new pack (teachers), and download the pack with its transcript as one file. */
export const useStudyPackActions = (lessonId: string, lessonTitle: string) => {
  const queryClient = useQueryClient();
  const requestNew = useMutation({
    mutationFn: () => studyPackApi.requestNew(lessonId),
    onSuccess: (response) => {
      queryClient.setQueryData(STUDY_PACK_QUERY_KEY(lessonId), response);
      toast.success("A new study pack is being written");
    },
    onError: toastApiError("Could not ask for a new study pack"),
  });
  const download = useMutation({
    mutationFn: async () => saveBlob((await studyPackApi.bundle(lessonId)).data, studyPackFileName(lessonTitle)),
    onError: toastApiError("Could not download the study pack"),
  });
  return { requestNew, download };
};
