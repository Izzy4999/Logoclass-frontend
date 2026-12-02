import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { coursePrerequisitesApi } from "@/api/course-registration";
import { toastApiError } from "@/lib/api-error";
import { COURSE_REGISTRATION_QUERY_KEY } from "@/lib/course-registration";
import { toast } from "@/lib/toast";
import type { CoursePrerequisiteInput } from "@/types/course-registration";

export const useCoursePrerequisites = () =>
  useQuery({
    queryKey: COURSE_REGISTRATION_QUERY_KEY.PREREQUISITES,
    queryFn: () => coursePrerequisitesApi.list(),
    select: (response) => response.data.data,
  });

export const useCoursePrerequisiteMutations = () => {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: COURSE_REGISTRATION_QUERY_KEY.PREREQUISITES });
  return {
    create: useMutation({
      mutationFn: (dto: CoursePrerequisiteInput) => coursePrerequisitesApi.create(dto),
      onSuccess: async () => {
        toast.success("Prerequisite added");
        await refresh();
      },
      onError: toastApiError("Could not add the prerequisite"),
    }),
    remove: useMutation({
      mutationFn: (id: string) => coursePrerequisitesApi.remove(id),
      onSuccess: refresh,
      onError: toastApiError("Could not remove the prerequisite"),
    }),
  };
};
