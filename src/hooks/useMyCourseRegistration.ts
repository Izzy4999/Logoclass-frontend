import { useQuery } from "@tanstack/react-query";

import { courseRegistrationApi } from "@/api/course-registration";
import { COURSE_REGISTRATION_QUERY_KEY } from "@/lib/course-registration";

export const useMyCourseRegistration = (termId: string | undefined) =>
  useQuery({
    queryKey: COURSE_REGISTRATION_QUERY_KEY.mine(termId ?? ""),
    queryFn: () => courseRegistrationApi.mine(termId ?? ""),
    enabled: Boolean(termId),
    select: (response) => response.data.data,
    retry: false,
  });
