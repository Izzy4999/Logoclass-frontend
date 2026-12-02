import { useQuery } from "@tanstack/react-query";

import { academicUnitsApi } from "@/api/academic";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import { buildTree, flattenTree } from "@/lib/tree";

/** The school's units as a tree and in depth-first order (for selects). */
export const useAcademicUnits = () =>
  useQuery({
    queryKey: ACADEMIC_QUERY_KEY.UNITS,
    queryFn: () => academicUnitsApi.list(),
    select: (response) => {
      const tree = buildTree(response.data.data);
      return { tree, ordered: flattenTree(tree) };
    },
  });
