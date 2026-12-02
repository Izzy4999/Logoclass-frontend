import { useQuery } from "@tanstack/react-query";

import { curriculumApi } from "@/api/academic";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { buildTree } from "@/lib/tree";
import type { CurriculumOwner } from "@/types/academic";

/** One curriculum tree; idle until a subject or programme is chosen. */
export const useCurriculum = (owner: CurriculumOwner | null) =>
  useQuery({
    queryKey: [...ACADEMIC_QUERY_KEY.CURRICULUM, owner],
    queryFn: () => curriculumApi.list(owner ?? {}),
    enabled: owner !== null,
    select: (response) => buildTree(response.data.data),
  });
