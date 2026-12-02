import { useState } from "react";

import { useCurrentTerms } from "@/hooks/useCurrentTerms";
import type { Term } from "@/types/class";

/** The current year's terms and the one picked, defaulting to the term the school marked current. */
export const useSelectedTerm = () => {
  const terms = useCurrentTerms();
  const [picked, setPicked] = useState("");
  const list = [...(terms.data ?? [])].sort((a, b) => a.order - b.order);
  const selected: Term | undefined =
    list.find((t) => t.id === picked) ?? list.find((t) => t.isCurrent) ?? list[0];
  return { terms: list, selected, select: setPicked, isLoading: terms.isLoading };
};
