import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Library, Sparkles } from "lucide-react";

import { BankQuestionItem } from "@/components/ai/teacher-tools/BankQuestionItem";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useQuestionBank, useQuestionBankMutations } from "@/hooks/useQuestionBank";
import { inputClass } from "@/lib/form-styles";
import {
  DEFAULT_GENERATED_QUESTIONS,
  MAX_GENERATED_QUESTIONS,
  QUESTION_TYPE_LABEL,
  QUESTION_TYPES,
} from "@/lib/teacher-tools";
import { generateQuestionsSchema, type GenerateQuestionsForm } from "@/schemas/teacher-tools";

/** This lesson's questions in the school's question bank; the AI writes them from the lesson, the teacher edits them. */
export function QuestionBankPanel({ lessonId }: { lessonId: string }) {
  const [page, setPage] = useState(1);
  const bank = useQuestionBank(lessonId, page);
  const { generate } = useQuestionBankMutations();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GenerateQuestionsForm>({
    resolver: zodResolver(generateQuestionsSchema),
    defaultValues: { type: "MCQ", count: DEFAULT_GENERATED_QUESTIONS },
  });
  const totalPages = bank.data?.meta.totalPages ?? 0;

  return (
    <section aria-labelledby="question-bank-heading" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 id="question-bank-heading" className="flex items-center gap-2 text-base font-semibold">
        <Library className="h-4 w-4 text-primary" aria-hidden />
        Question bank
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Questions from this lesson, with answers, for teachers only. Generating uses the school's AI credits.
      </p>
      <form
        onSubmit={handleSubmit((form) => generate.mutate({ lessonId, ...form }, { onSuccess: () => setPage(1) }))}
        className="mt-4 flex flex-wrap items-end gap-3"
      >
        <div>
          <label htmlFor="bank-type" className="text-xs font-medium text-muted-foreground">
            Type
          </label>
          <select id="bank-type" {...register("type")} className={`mt-1 ${inputClass(false)}`}>
            {QUESTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {QUESTION_TYPE_LABEL[type]}
              </option>
            ))}
          </select>
        </div>
        <div className="w-24">
          <label htmlFor="bank-count" className="text-xs font-medium text-muted-foreground">
            How many
          </label>
          <input
            id="bank-count"
            type="number"
            min={1}
            max={MAX_GENERATED_QUESTIONS}
            {...register("count", { valueAsNumber: true })}
            aria-invalid={errors.count ? true : undefined}
            className={`mt-1 ${inputClass(Boolean(errors.count))}`}
          />
        </div>
        <Button type="submit" disabled={generate.isPending}>
          <Sparkles aria-hidden />
          {generate.isPending ? "Writing questions…" : "Generate with AI"}
        </Button>
        {errors.count && <p className="w-full text-xs text-destructive">{errors.count.message}</p>}
      </form>
      <div className="mt-5">
        {bank.isLoading ? (
          <Skeleton className="h-24 w-full" />
        ) : bank.isError ? (
          <p className="text-sm text-destructive">Could not load the question bank.</p>
        ) : !bank.data?.data.length ? (
          <EmptyState title="No questions yet" description="Generate some from this lesson, then edit them." />
        ) : (
          <>
            <ul className="space-y-3">
              {bank.data.data.map((question) => (
                <BankQuestionItem key={question.id} question={question} />
              ))}
            </ul>
            {totalPages > 1 && (
              <div className="mt-4 flex items-center justify-end gap-2 text-sm">
                <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                  Previous
                </Button>
                <span className="text-muted-foreground">
                  {page} of {totalPages}
                </span>
                <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
