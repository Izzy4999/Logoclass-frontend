import { useQuery } from "@tanstack/react-query";

import { aiIndexApi } from "@/api/ai-index";
import { AI_SOURCES_POLL_MS, AI_SOURCES_QUERY_KEY } from "@/lib/ai-index";

/** A lesson's transcripts and materials with their AI status; refreshes while any is still being prepared. */
export const useLessonAiSources = (lessonId: string) =>
  useQuery({
    queryKey: AI_SOURCES_QUERY_KEY(lessonId),
    queryFn: () => aiIndexApi.getLessonSources(lessonId),
    select: (response) => response.data.data,
    refetchInterval: (q) => {
      const sources = q.state.data?.data.data;
      const pending = [...(sources?.transcripts ?? []), ...(sources?.materials ?? [])].some(
        (s) => s.status === "PENDING",
      );
      return pending ? AI_SOURCES_POLL_MS : false;
    },
  });
