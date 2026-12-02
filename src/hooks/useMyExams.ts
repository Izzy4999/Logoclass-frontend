import { useQuery } from "@tanstack/react-query";

import { examsApi } from "@/api/exams";
import { EXAM_QUERY_KEY } from "@/lib/exam-monitoring";

export const useMyExams = (enabled = true) =>
  useQuery({
    queryKey: EXAM_QUERY_KEY.MINE,
    queryFn: () => examsApi.mine(),
    select: (response) => response.data.data,
    enabled,
  });
