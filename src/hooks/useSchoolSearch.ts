import { useQuery } from "@tanstack/react-query";

import { schoolsApi } from "@/api/schools";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { SCHOOL_QUERY_KEYS, SCHOOL_SEARCH_MIN_LENGTH } from "@/lib/school-identity";

/** The picker: active schools by part of the name or by exact school code, once the query is long enough. */
export const useSchoolSearch = (query: string) => {
  const debounced = useDebouncedValue(query.trim());
  const isSearchable = debounced.length >= SCHOOL_SEARCH_MIN_LENGTH;

  const search = useQuery({
    queryKey: SCHOOL_QUERY_KEYS.lookup(debounced),
    queryFn: async () => (await schoolsApi.lookup(debounced)).data.data,
    enabled: isSearchable,
    staleTime: 60_000,
  });

  return { ...search, isSearchable, isSettling: debounced !== query.trim() };
};
