import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lightbulb, MessageCircleQuestion } from "lucide-react";

import { AskCitationLink } from "@/components/ai/ask/AskCitationLink";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAskQuestion } from "@/hooks/useAskQuestion";
import { askSchema, type AskForm } from "@/schemas/ask";

interface AskPanelProps {
  lessonId: string;
  subject: { id: string; name: string } | null;
}

/** "Ask about this lesson" or, when the lesson has a subject, "ask about the whole subject"; answers cite the class moment or page. */
export function AskPanel({ lessonId, subject }: AskPanelProps) {
  const ask = useAskQuestion({ lessonId, subjectId: subject?.id ?? null });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AskForm>({ resolver: zodResolver(askSchema), defaultValues: { question: "", target: "lesson" } });
  const answer = ask.data;

  return (
    <section aria-labelledby="ask-heading" className="rounded-xl border border-slate-200 bg-white shadow-sm p-6">
      <h2 id="ask-heading" className="flex items-center gap-2 text-base font-semibold">
        <MessageCircleQuestion className="h-4 w-4 text-primary" aria-hidden />
        Ask the study partner
      </h2>
      <form onSubmit={handleSubmit((values) => ask.mutate(values))} className="mt-3 space-y-3">
        <div>
          <label htmlFor="ask-question" className="sr-only">
            Your question
          </label>
          <textarea
            id="ask-question"
            rows={3}
            {...register("question")}
            placeholder="e.g. Why do leaves need sunlight?"
            aria-invalid={errors.question ? true : undefined}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          />
          {errors.question && <p className="mt-1 text-xs text-destructive">{errors.question.message}</p>}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {subject ? (
            <fieldset className="flex gap-4 text-sm">
              <legend className="sr-only">What to ask about</legend>
              <label className="flex items-center gap-1.5">
                <input type="radio" value="lesson" {...register("target")} />
                This lesson
              </label>
              <label className="flex items-center gap-1.5">
                <input type="radio" value="subject" {...register("target")} />
                All of {subject.name}
              </label>
            </fieldset>
          ) : (
            <span />
          )}
          <Button type="submit" disabled={ask.isPending}>
            Ask
          </Button>
        </div>
      </form>

      {ask.isPending && <Skeleton className="mt-4 h-24 w-full" />}
      {answer && !ask.isPending && (
        <div className="mt-4 space-y-3" aria-live="polite">
          {answer.notice && answer.mode !== "refused" && (
            <p className="flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
              {answer.notice}
            </p>
          )}
          <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">{answer.answer}</p>
          {answer.mode === "refused" ? null : answer.citations.length > 0 ? (
            <ul className="space-y-1 text-xs">
              {answer.citations.map((citation) => (
                <li key={citation.n}>
                  <AskCitationLink citation={citation} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-muted-foreground">This answer did not cite the class material.</p>
          )}
        </div>
      )}
    </section>
  );
}
