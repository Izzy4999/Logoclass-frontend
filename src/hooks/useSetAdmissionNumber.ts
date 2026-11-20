import { useMutation, useQueryClient } from "@tanstack/react-query";

import { usersApi } from "@/api/users";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";

/** Gives a pupil the admission number they sign in with; a number another pupil in the school holds comes back as a toast. */
export const useSetAdmissionNumber = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (admissionNumber: string) => usersApi.update(userId, { admissionNumber }),
    onSuccess: () => {
      toast.success("Admission number saved");
      return queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: toastApiError("Couldn't save the admission number"),
  });
};
