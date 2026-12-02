import { useQuery } from "@tanstack/react-query";

import { studyPackApi } from "@/api/study-pack";
import { STUDY_PACK_POLL_MS, STUDY_PACK_QUERY_KEY } from "@/lib/study-pack";

/** A lesson's study pack and searchable transcript; refreshes while a pack is being written. */
export const useStudyPack = (lessonId: string) =>
  useQuery({
    queryKey: STUDY_PACK_QUERY_KEY(lessonId),
    queryFn: () => studyPackApi.get(lessonId),
    select: (response) => response.data.data,
    refetchInterval: (q) => (q.state.data?.data.data.status === "PENDING" ? STUDY_PACK_POLL_MS : false),
  });
