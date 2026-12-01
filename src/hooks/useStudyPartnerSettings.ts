import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { studyPartnerApi } from "@/api/study-partner";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { StudyPartnerSettings } from "@/types/study-partner";

const SETTINGS_KEY = ["study-partner-settings"] as const;

export const useStudyPartnerSettings = () =>
  useQuery({
    queryKey: SETTINGS_KEY,
    queryFn: async () => (await studyPartnerApi.settings()).data.data,
    staleTime: 60_000,
  });

export const useUpdateStudyPartnerSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings: StudyPartnerSettings) => (await studyPartnerApi.updateSettings(settings)).data.data,
    onSuccess: (saved) => {
      queryClient.setQueryData(SETTINGS_KEY, saved);
      toast.success("Study partner settings saved");
    },
    onError: toastApiError("Could not save study partner settings"),
  });
};
