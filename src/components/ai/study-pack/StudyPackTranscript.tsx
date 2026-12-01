import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { formatTimestamp } from "@/lib/ai-index";
import { filterTranscripts } from "@/lib/study-pack";
import { transcriptFilterSchema, type TranscriptFilterForm } from "@/schemas/ai-index";
import type { LessonTranscript } from "@/types/study-pack";

/** Every recorded class's transcript, filtered in the browser so it also works from the downloaded pack. */
export const StudyPackTranscript = ({ transcripts }: { transcripts: LessonTranscript[] }) => {
  const {
    register,
    control,
    formState: { errors },
  } = useForm<TranscriptFilterForm>({
    resolver: zodResolver(transcriptFilterSchema),
    defaultValues: { filter: "" },
    mode: "onChange",
  });
  const filter = useDebouncedValue(useWatch({ control, name: "filter" }));
  const shown = filterTranscripts(transcripts, filter);

  return (
    <div>
      <h3 className="text-sm font-semibold">Transcript</h3>
      <label htmlFor="transcript-filter" className="sr-only">
        Find words in the transcript
      </label>
      <input
        id="transcript-filter"
        {...register("filter")}
        placeholder="Find words in the transcript"
        aria-invalid={errors.filter ? true : undefined}
        className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      />
      {errors.filter && <p className="mt-1 text-xs text-destructive">{errors.filter.message}</p>}
      {shown.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">
          {transcripts.length === 0 ? "No class transcript yet." : "No line matches those words."}
        </p>
      ) : (
        <div className="mt-3 max-h-96 space-y-4 overflow-y-auto pr-1">
          {shown.map((t) => (
            <section key={t.liveClassId} aria-label={t.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.title}</h4>
              <ol className="mt-1.5 space-y-1.5">
                {t.lines.map((line, i) => (
                  <li key={`${i}-${line.startSeconds}`} className="flex gap-3 text-sm">
                    {line.startSeconds !== null && (
                      <Link
                        to={`/live-classes/${t.liveClassId}/recording`}
                        className="w-12 shrink-0 font-medium tabular-nums text-primary hover:underline"
                      >
                        {formatTimestamp(line.startSeconds)}
                      </Link>
                    )}
                    <p className="leading-relaxed">{line.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
