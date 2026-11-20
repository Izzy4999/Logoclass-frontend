import { useState } from "react";
import { ChevronRight, Loader2, Search } from "lucide-react";

import { SchoolLogo } from "@/components/school-identity/SchoolLogo";
import { useSchoolSearch } from "@/hooks/useSchoolSearch";
import { inputClass } from "@/lib/form-styles";
import { SCHOOL_SEARCH_MAX_LENGTH, SCHOOL_SEARCH_MIN_LENGTH } from "@/lib/school-identity";
import { useSignInSchoolStore } from "@/stores/signInSchoolStore";

const RESULTS_ID = "school-results";

/** Find your school by name or by the six-character code on your school letter. */
export const SchoolPicker = () => {
  const [query, setQuery] = useState("");
  const remember = useSignInSchoolStore((state) => state.remember);
  const search = useSchoolSearch(query);
  const isWaiting = search.isSearchable && (search.isFetching || search.isSettling);

  return (
    <div>
      <label htmlFor="school-search" className="block text-sm font-medium text-foreground">
        Your school
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-[calc(50%-2px)] text-muted-foreground" aria-hidden="true" />
        <input
          id="school-search"
          type="search"
          value={query}
          maxLength={SCHOOL_SEARCH_MAX_LENGTH}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="School name or school code"
          autoComplete="off"
          aria-controls={RESULTS_ID}
          className={`${inputClass()} pl-9`}
        />
        {isWaiting && (
          <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-[calc(50%-2px)] animate-spin text-muted-foreground" aria-hidden="true" />
        )}
      </div>

      <div id={RESULTS_ID} aria-live="polite" className="mt-3 min-h-[3.5rem]">
        {!search.isSearchable && (
          <p className="text-[13px] text-muted-foreground">
            Type at least {SCHOOL_SEARCH_MIN_LENGTH} letters of the name, or the code your school gave you.
          </p>
        )}
        {search.isSearchable && search.isError && (
          <p className="text-[13px] font-medium text-destructive">
            We couldn't search just now.{" "}
            <button type="button" onClick={() => void search.refetch()} className="underline underline-offset-4">
              Try again
            </button>
          </p>
        )}
        {search.isSearchable && search.isSuccess && !search.isSettling && search.data.length === 0 && (
          <p className="rounded-lg border border-dashed border-muted-foreground/40 px-3 py-3 text-[13px] text-muted-foreground">
            No school matches “{query.trim()}”. Check the spelling, or ask your school for its code.
          </p>
        )}
        {search.isSuccess && search.data.length > 0 && (
          <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
            {search.data.map((school) => (
              <li key={school.slug}>
                <button
                  type="button"
                  onClick={() => remember(school.slug)}
                  className="group flex w-full items-center gap-3 bg-card px-3 py-2.5 text-left transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
                >
                  <SchoolLogo name={school.name} logoUrl={school.logoUrl} className="h-9 w-9 text-[13px]" />
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">{school.name}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
