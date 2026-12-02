import { useMutation, useQueryClient } from "@tanstack/react-query";

import { courseRegistrationApi } from "@/api/course-registration";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { RegistrationSettingsInput } from "@/types/course-registration";

export const useSaveRegistrationSettings = (termId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: RegistrationSettingsInput) => courseRegistrationApi.saveSettings(termId, dto),
    onSuccess: async () => {
      toast.success("Registration settings saved");
      await queryClient.invalidateQueries({ queryKey: ["academic-years"] });
    },
    onError: toastApiError("Could not save the registration settings"),
  });
};
