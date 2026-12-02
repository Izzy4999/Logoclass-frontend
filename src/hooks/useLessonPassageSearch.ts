import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { aiIndexApi } from "@/api/ai-index";
import { PASSAGE_SEARCH_QUERY_KEY } from "@/lib/ai-index";

/** Searches on submit, not per keystroke: a search by meaning uses the school's AI credits. */
export const useLessonPassageSearch = (lessonId: string) => {
  const [submitted, setSubmitted] = useState("");
  const query = useQuery({
    queryKey: PASSAGE_SEARCH_QUERY_KEY(lessonId, submitted),
    queryFn: () => aiIndexApi.searchLesson(lessonId, submitted),
    select: (response) => response.data.data,
    enabled: submitted !== "",
    staleTime: Infinity,
  });
  return { ...query, submitted, search: setSubmitted };
};
