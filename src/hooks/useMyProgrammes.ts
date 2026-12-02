import { useQuery } from "@tanstack/react-query";

import { academyLearningApi } from "@/api/academy";
import { ACADEMY_QUERY_KEY } from "@/lib/academy";

export const useMyProgrammes = () =>
  useQuery({
    queryKey: ACADEMY_QUERY_KEY.MINE,
    queryFn: () => academyLearningApi.mine(),
    select: (response) => response.data.data,
  });

export const useMyCertificates = () =>
  useQuery({
    queryKey: ACADEMY_QUERY_KEY.CERTIFICATES,
    queryFn: () => academyLearningApi.certificates(),
    select: (response) => response.data.data,
  });
