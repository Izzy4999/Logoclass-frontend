import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2 } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { FormField } from "@/components/academic/FormField";
import { LessonCurriculumField } from "@/components/lessons/LessonCurriculumField";
import { LessonMaterials } from "@/components/lessons/LessonMaterials";
import { useCurrentTerms } from "@/hooks/useCurrentTerms";
import { useGradeLevels } from "@/hooks/useGradeLevels";
import { useLessonMutations } from "@/hooks/useLessonMutations";
import { useSaveLesson } from "@/hooks/useSaveLesson";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { useSubjectOptions } from "@/hooks/useSubjectOptions";
import { CARD, PRIMARY_BUTTON, inputClass } from "@/lib/form-styles";
import { attachmentsToStaged, lessonFormValues } from "@/lib/lessons";
import { cn } from "@/lib/utils";
import { buildLessonSchema, type LessonForm } from "@/schemas/lesson";
import type { Lesson, StagedFile } from "@/types/lesson";

interface LessonEditorProps {
  lesson: Lesson | undefined;
  onDeleted: () => void;
}

export const LessonEditor = ({ lesson, onDeleted }: LessonEditorProps) => {
  const isEdit = lesson !== undefined;
  const { labels } = useSchoolLabels();
  const { data: levels } = useGradeLevels();
  const { data: subjects } = useSubjectOptions();
  const { data: terms } = useCurrentTerms();
  const { remove } = useLessonMutations();
  const save = useSaveLesson(lesson?.id ?? null);
  const [staged, setStaged] = useState<StagedFile[]>(() => attachmentsToStaged(lesson));
  const [deleteOpen, setDeleteOpen] = useState(false);
  const methods = useForm<LessonForm>({
    resolver: zodResolver(buildLessonSchema(labels)),
    defaultValues: lessonFormValues(lesson),
  });
  const { register, handleSubmit, formState: { errors, isSubmitting } } = methods;
  const levelWord = labels.level.singular;
  const subjectWord = labels.subject.singular;

  return (
    <FormProvider {...methods}>
      <div className={cn(CARD, "p-6")}>
        <h3 className="text-sm font-semibold text-foreground mb-4">Lesson Details</h3>

        <form id="lesson-form" onSubmit={handleSubmit((form) => save(form, staged))} className="space-y-4">
          <p className="text-xs text-muted-foreground">
            A lesson needs at least one of a {levelWord.toLowerCase()}, a {subjectWord.toLowerCase()} or a curriculum item.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {isEdit ? (
              <FormField label={levelWord} htmlFor="lesson-level" hint="Set when the lesson was created">
                <input id="lesson-level" readOnly disabled value={lesson.gradeLevel?.name ?? `No ${levelWord.toLowerCase()}`} className={cn(inputClass(), "opacity-60 cursor-not-allowed")} />
              </FormField>
            ) : (
              <FormField label={levelWord} htmlFor="lesson-level" error={errors.gradeLevelId?.message}>
                <select id="lesson-level" {...register("gradeLevelId")} className={inputClass(Boolean(errors.gradeLevelId))}>
                  <option value="">No {levelWord.toLowerCase()}</option>
                  {levels?.map((level) => <option key={level.id} value={level.id}>{level.name}</option>)}
                </select>
              </FormField>
            )}

            <FormField label={subjectWord} htmlFor="lesson-subject">
              <select id="lesson-subject" {...register("subjectId")} className={inputClass()}>
                <option value="">No specific {subjectWord.toLowerCase()}</option>
                {subjects?.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.code ? `[${subject.code}] ` : ""}{subject.name}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <LessonCurriculumField lesson={lesson} />

          <FormField label={labels.term.singular} htmlFor="lesson-term">
            <select id="lesson-term" {...register("termId")} className={inputClass()}>
              <option value="">No specific {labels.term.singular.toLowerCase()}</option>
              {terms?.map((term) => <option key={term.id} value={term.id}>{term.name}</option>)}
            </select>
          </FormField>

          <FormField label="Title *" htmlFor="lesson-title" error={errors.title?.message}>
            <input id="lesson-title" {...register("title")} placeholder="e.g. Introduction to Algebra" className={inputClass(Boolean(errors.title))} />
          </FormField>

          <FormField label="Description" htmlFor="lesson-description">
            <textarea id="lesson-description" {...register("description")} rows={3} placeholder="What will students learn in this lesson?" className={cn(inputClass(), "resize-none")} />
          </FormField>

          <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
            <input type="checkbox" {...register("isPublished")} className="h-4 w-4 rounded border-slate-300" />
            <span className="font-medium text-foreground">Published</span>
            <span className="text-xs text-muted-foreground">
              {isEdit ? "(students can see published lessons)" : "(publish immediately after saving)"}
            </span>
          </label>
        </form>
      </div>

      <LessonMaterials staged={staged} onChange={setStaged} />

      <div className="flex items-center justify-between">
        {isEdit ? (
          <button
            type="button"
            onClick={() => setDeleteOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete Lesson
          </button>
        ) : <span />}
        <button type="submit" form="lesson-form" disabled={isSubmitting} className={PRIMARY_BUTTON}>
          {isEdit ? "Save Changes" : "Add Lesson"}
        </button>
      </div>

      {isEdit && (
        <ConfirmDialog
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onConfirm={() => remove.mutate(lesson.id, { onSuccess: onDeleted })}
          loading={remove.isPending}
          title="Delete Lesson"
          message={`Delete "${lesson.title}"? All attachments will also be removed.`}
          confirmLabel="Delete"
        />
      )}
    </FormProvider>
  );
};
