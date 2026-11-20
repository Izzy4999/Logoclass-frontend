import { useCurrentTerms } from "@/hooks/useCurrentTerms";
import type { Term } from "@/types/class";

/** The term the school has marked current, if academic years are set up. */
export const useCurrentTerm = (): Term | undefined => {
  const { data: terms } = useCurrentTerms();
  return terms?.find((term) => term.isCurrent);
};
