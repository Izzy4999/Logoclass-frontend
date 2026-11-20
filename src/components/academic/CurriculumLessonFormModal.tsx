import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { useCurriculumMutations } from "@/hooks/useCurriculumMutations";
import { inputClass } from "@/lib/form-styles";
import { curriculumLessonSchema, type CurriculumLessonForm } from "@/schemas/academic";
import type { CurriculumNode } from "@/types/academic";

const EMPTY_LESSON: CurriculumLessonForm = { title: "", description: "", isPublished: false };

interface CurriculumLessonFormModalProps {
  node: CurriculumNode | null;
  onClose: () => void;
}

/** A lesson placed under a curriculum item, with no level; content is added on the lesson page. */
export const CurriculumLessonFormModal = ({ node, onClose }: CurriculumLessonFormModalProps) => {
  const { addLesson } = useCurriculumMutations();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CurriculumLessonForm>({
    resolver: zodResolver(curriculumLessonSchema),
    defaultValues: EMPTY_LESSON,
  });

  useEffect(() => {
    reset(EMPTY_LESSON);
  }, [node, reset]);

  const submit = (form: CurriculumLessonForm): void => {
    if (!node) return;
    addLesson.mutate(
      {
        curriculumNodeId: node.id,
        title: form.title,
        description: form.description || undefined,
        isPublished: form.isPublished,
      },
      { onSuccess: onClose },
    );
  };

  return (
    <Modal open={node !== null} onClose={onClose} title={`Add a lesson to ${node?.title ?? ""}`}>
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <FormField label="Title *" htmlFor="lesson-title" error={errors.title?.message}>
          <input id="lesson-title" {...register("title")} className={inputClass(Boolean(errors.title))} />
        </FormField>
        <FormField label="Description" htmlFor="lesson-description" error={errors.description?.message}>
          <textarea id="lesson-description" rows={2} {...register("description")} className={`${inputClass(Boolean(errors.description))} resize-none`} />
        </FormField>
        <label className="flex items-center gap-2 text-sm text-foreground">
          <input type="checkbox" {...register("isPublished")} className="h-4 w-4 rounded border-slate-300 accent-primary" />
          Publish now
        </label>
        <FormActions onCancel={onClose} submitLabel="Add lesson" isPending={addLesson.isPending} />
      </form>
    </Modal>
  );
};
