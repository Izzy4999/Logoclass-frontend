import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { courseOfferingsApi } from "@/api/course-registration";
import { toastApiError } from "@/lib/api-error";
import { COURSE_REGISTRATION_QUERY_KEY } from "@/lib/course-registration";
import { toast } from "@/lib/toast";
import type { CourseOfferingFilter, CourseOfferingInput } from "@/types/course-registration";

export const useCourseOfferings = (filter: CourseOfferingFilter) =>
  useQuery({
    queryKey: COURSE_REGISTRATION_QUERY_KEY.offerings(filter),
    queryFn: () => courseOfferingsApi.list(filter),
    select: (response) => response.data.data,
  });

export const useCourseOfferingMutations = () => {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: COURSE_REGISTRATION_QUERY_KEY.ROOT });
  return {
    create: useMutation({
      mutationFn: (dto: CourseOfferingInput) => courseOfferingsApi.create(dto),
      onSuccess: async () => {
        toast.success("Course offered");
        await refresh();
      },
      onError: toastApiError("Could not offer the course"),
    }),
    remove: useMutation({
      mutationFn: (id: string) => courseOfferingsApi.remove(id),
      onSuccess: refresh,
      onError: toastApiError("Could not remove the offering"),
    }),
  };
};
