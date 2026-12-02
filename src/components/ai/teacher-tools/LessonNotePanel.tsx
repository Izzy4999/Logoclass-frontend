import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { NotebookPen, Sparkles } from "lucide-react";

import { FormField } from "@/components/academic/FormField";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useDraftLessonNote, useLessonNote, useSaveLessonNote } from "@/hooks/useLessonNote";
import { inputClass } from "@/lib/form-styles";
import { formatDateTime } from "@/lib/utils";
import { lessonNoteSchema, type LessonNoteForm } from "@/schemas/teacher-tools";

/** The teacher's lesson note: drafted by AI from this lesson and the materials it may read, edited, then saved. Students never see it. */
export function LessonNotePanel({ lessonId }: { lessonId: string }) {
  const note = useLessonNote(lessonId, true);
  const save = useSaveLessonNote(lessonId);
  const draft = useDraftLessonNote(lessonId);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm<LessonNoteForm>({ resolver: zodResolver(lessonNoteSchema), defaultValues: { content: "" } });

  useEffect(() => {
    if (note.data) reset({ content: note.data.content ?? "" });
  }, [note.data, reset]);

  const fillDraft = (): void =>
    draft.mutate(undefined, { onSuccess: (text) => setValue("content", text, { shouldDirty: true }) });

  return (
    <section aria-labelledby="lesson-note-heading" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="lesson-note-heading" className="flex items-center gap-2 text-base font-semibold">
            <NotebookPen className="h-4 w-4 text-primary" aria-hidden />
            Lesson note
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            For teachers only. An AI draft uses this lesson and the materials marked "AI can use this", and each draft
            uses the school's AI credits.
            {note.data?.updatedAt && ` Saved ${formatDateTime(note.data.updatedAt)}.`}
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={fillDraft} disabled={draft.isPending}>
          <Sparkles aria-hidden />
          {draft.isPending ? "Drafting…" : "Draft with AI"}
        </Button>
      </div>
      {note.isLoading ? (
        <Skeleton className="mt-4 h-40 w-full" />
      ) : note.isError ? (
        <p className="mt-4 text-sm text-destructive">Could not load the lesson note.</p>
      ) : (
        <form onSubmit={handleSubmit((form) => save.mutate(form.content))} className="mt-4 space-y-3">
          <FormField label="Note" htmlFor={`lesson-note-${lessonId}`} error={errors.content?.message}>
            <textarea
              id={`lesson-note-${lessonId}`}
              rows={12}
              placeholder="Topic, objectives, presentation, evaluation…"
              {...register("content")}
              aria-invalid={errors.content ? true : undefined}
              className={`mt-1 font-mono text-[13px] leading-relaxed ${inputClass(Boolean(errors.content))}`}
            />
          </FormField>
          <div className="flex justify-end">
            <Button type="submit" disabled={!isDirty || save.isPending}>
              {save.isPending ? "Saving…" : "Save note"}
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}
