import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil, Sparkles, Trash2 } from "lucide-react";

import { FormField } from "@/components/academic/FormField";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useQuestionBankMutations } from "@/hooks/useQuestionBank";
import { DANGER_ICON_BUTTON, ICON_BUTTON, inputClass } from "@/lib/form-styles";
import { QUESTION_TYPE_LABEL } from "@/lib/teacher-tools";
import { bankQuestionSchema, type BankQuestionForm } from "@/schemas/teacher-tools";
import type { BankQuestion } from "@/types/teacher-tools";

const formOf = (q: BankQuestion): BankQuestionForm => ({
  hasOptions: q.type !== "SHORT_ANSWER",
  question: q.question,
  options: (q.options ?? []).join("\n"),
  answer: q.answer,
  explanation: q.explanation ?? "",
});

/** One question in the bank, with its answer, editable in place. */
export function BankQuestionItem({ question }: { question: BankQuestion }) {
  const [editing, setEditing] = useState(false);
  const { edit, remove } = useQuestionBankMutations();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BankQuestionForm>({ resolver: zodResolver(bankQuestionSchema), defaultValues: formOf(question) });
  const fieldId = (name: string): string => `bank-${question.id}-${name}`;

  const submit = (form: BankQuestionForm): void =>
    edit.mutate(
      {
        id: question.id,
        changes: {
          question: form.question,
          answer: form.answer,
          explanation: form.explanation,
          ...(form.hasOptions && {
            options: form.options.split("\n").map((o) => o.trim()).filter(Boolean),
          }),
        },
      },
      { onSuccess: () => setEditing(false) },
    );

  if (editing) {
    return (
      <li className="rounded-lg border border-primary/30 bg-primary/5 p-4">
        <form onSubmit={handleSubmit(submit)} className="space-y-3">
          <FormField label="Question" htmlFor={fieldId("q")} error={errors.question?.message}>
            <textarea id={fieldId("q")} rows={2} {...register("question")} className={`mt-1 ${inputClass(Boolean(errors.question))}`} />
          </FormField>
          {question.type === "MCQ" && (
            <FormField label="Options, one per line" htmlFor={fieldId("o")} error={errors.options?.message}>
              <textarea id={fieldId("o")} rows={4} {...register("options")} className={`mt-1 ${inputClass(Boolean(errors.options))}`} />
            </FormField>
          )}
          <FormField label="Answer" htmlFor={fieldId("a")} error={errors.answer?.message}>
            <input id={fieldId("a")} {...register("answer")} className={`mt-1 ${inputClass(Boolean(errors.answer))}`} />
          </FormField>
          <FormField label="Explanation" htmlFor={fieldId("e")} error={errors.explanation?.message}>
            <textarea id={fieldId("e")} rows={2} {...register("explanation")} className={`mt-1 ${inputClass(false)}`} />
          </FormField>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={edit.isPending}>
              Save question
            </Button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className="group rounded-lg border border-slate-100 bg-slate-50/60 p-4 transition-colors hover:border-slate-200">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{QUESTION_TYPE_LABEL[question.type]}</Badge>
            {question.model && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Sparkles className="h-3 w-3" aria-hidden /> AI draft
              </span>
            )}
          </div>
          <p className="text-sm font-medium text-foreground">{question.question}</p>
          {question.options && (
            <ul className="grid gap-1 text-sm sm:grid-cols-2">
              {question.options.map((option) => (
                <li key={option} className={option === question.answer ? "font-semibold text-emerald-700" : "text-muted-foreground"}>
                  {option}
                </li>
              ))}
            </ul>
          )}
          {!question.options && <p className="text-sm font-semibold text-emerald-700">{question.answer}</p>}
          {question.explanation && <p className="text-xs text-muted-foreground">{question.explanation}</p>}
        </div>
        <div className="flex shrink-0 gap-1">
          <button type="button" className={ICON_BUTTON} onClick={() => setEditing(true)} aria-label="Edit question">
            <Pencil className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            className={DANGER_ICON_BUTTON}
            disabled={remove.isPending}
            onClick={() => remove.mutate(question.id)}
            aria-label="Remove question"
          >
            <Trash2 className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </li>
  );
}
