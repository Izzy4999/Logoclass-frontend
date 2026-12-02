import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Clock, FileText, Search } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useLessonPassageSearch } from "@/hooks/useLessonPassageSearch";
import { formatTimestamp } from "@/lib/ai-index";
import { passageSearchSchema, type PassageSearchForm } from "@/schemas/ai-index";
import type { PassageHit } from "@/types/ai-index";

const Citation = ({ hit }: { hit: PassageHit }) => {
  const { source } = hit;
  if (source.kind === "TRANSCRIPT" && source.liveClassId) {
    return (
      <Link
        to={`/live-classes/${source.liveClassId}/recording`}
        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
      >
        <Clock className="h-3.5 w-3.5" aria-hidden />
        {hit.startSeconds !== null && <span className="tabular-nums">{formatTimestamp(hit.startSeconds)}</span>}
        <span className="text-muted-foreground">· {source.title}</span>
      </Link>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 font-medium">
      <FileText className="h-3.5 w-3.5" aria-hidden />
      {hit.page !== null && <span className="tabular-nums">Page {hit.page}</span>}
      <span className="text-muted-foreground">· {source.title}</span>
    </span>
  );
};

/** Finds the passage in a lesson's class transcripts and handouts, with the moment or page it came from. */
export function LessonPassageSearch({ lessonId }: { lessonId: string }) {
  const { data, isFetching, isError, submitted, search } = useLessonPassageSearch(lessonId);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PassageSearchForm>({ resolver: zodResolver(passageSearchSchema) });

  return (
    <section aria-labelledby="passage-search-heading" className="rounded-xl border border-slate-200 bg-white shadow-sm p-6">
      <h2 id="passage-search-heading" className="text-base font-semibold">
        Search this lesson
      </h2>
      <form onSubmit={handleSubmit(({ q }) => search(q))} className="mt-3 flex gap-2" role="search">
        <div className="flex-1">
          <label htmlFor="passage-search" className="sr-only">
            Search the lesson's classes and materials
          </label>
          <input
            id="passage-search"
            {...register("q")}
            placeholder="e.g. what does chlorophyll do?"
            aria-invalid={errors.q ? true : undefined}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          />
          {errors.q && <p className="mt-1 text-xs text-destructive">{errors.q.message}</p>}
        </div>
        <Button type="submit" disabled={isFetching}>
          <Search className="h-4 w-4" aria-hidden />
          Search
        </Button>
      </form>

      {isFetching && <Skeleton className="mt-4 h-20 w-full" />}
      {isError && <EmptyState title="Search failed" description="Try again in a moment." />}
      {data && !isFetching && submitted && (
        <div className="mt-4" aria-live="polite">
          {data.results.length === 0 ? (
            <EmptyState title="No matching passages" description="Try other words, or wait for new material to finish preparing." />
          ) : (
            <ol className="space-y-3">
              {data.results.map((hit) => (
                <li key={hit.passageId} className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm">
                  <div className="text-xs">
                    <Citation hit={hit} />
                  </div>
                  <p className="mt-1.5 leading-relaxed text-foreground">{hit.text}</p>
                </li>
              ))}
            </ol>
          )}
          {data.mode === "keyword" && data.results.length > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">Matched by keyword.</p>
          )}
        </div>
      )}
    </section>
  );
}
