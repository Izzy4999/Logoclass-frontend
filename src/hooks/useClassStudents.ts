import { useMutation } from "@tanstack/react-query";

import { enrollmentsApi } from "@/api/classes";
import { toastApiError } from "@/lib/api-error";
import { OPTION_LIST_LIMIT } from "@/lib/academic";

/** The students enrolled in one class, fetched when the bursar adds the whole class to an invoice. */
export const useClassStudents = () =>
  useMutation({
    mutationFn: async (classSectionId: string) =>
      (await enrollmentsApi.list({ classSectionId, status: "ENROLLED", limit: OPTION_LIST_LIMIT })).data.data.map(
        (enrollment) => enrollment.student,
      ),
    onError: toastApiError("Could not load the class"),
  });
