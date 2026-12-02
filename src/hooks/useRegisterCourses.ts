import { useMutation, useQueryClient } from "@tanstack/react-query";

import { courseRegistrationApi } from "@/api/course-registration";
import { toastApiError } from "@/lib/api-error";
import { COURSE_REGISTRATION_QUERY_KEY } from "@/lib/course-registration";
import { toast } from "@/lib/toast";

export const useRegisterCourses = (termId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (subjectIds: string[]) => courseRegistrationApi.register(termId, subjectIds),
    onSuccess: (response) => {
      queryClient.setQueryData(COURSE_REGISTRATION_QUERY_KEY.mine(termId), response);
      toast.success("Courses registered", `${response.data.data.registeredCredits} credit units this semester.`);
    },
    onError: toastApiError("Could not register your courses"),
  });
};
