import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { UnitSelect } from "@/components/academic/UnitSelect";
import { useSubjectMutations } from "@/hooks/useAcademicRecordMutations";
import { useGradeLevels } from "@/hooks/useGradeLevels";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { SUBJECT_CATEGORY_OPTIONS } from "@/lib/academic";
import { subjectFormOf, subjectInputOf } from "@/lib/academic-forms";
import { inputClass } from "@/lib/form-styles";
import { subjectSchema, type SubjectForm } from "@/schemas/academic";
import type { Subject } from "@/types/class";

interface SubjectFormModalProps {
  open: boolean;
  subject: Subject | null;
  onClose: () => void;
}

export const SubjectFormModal = ({ open, subject, onClose }: SubjectFormModalProps) => {
  const { labels } = useSchoolLabels();
  const { data: levels } = useGradeLevels();
  const { create, update } = useSubjectMutations();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<SubjectForm>({
    resolver: zodResolver(subjectSchema),
    defaultValues: subjectFormOf(subject),
  });

  useEffect(() => {
    if (open) reset(subjectFormOf(subject));
  }, [open, subject, reset]);

  const submit = (form: SubjectForm): void => {
    const input = subjectInputOf(form);
    if (subject) update.mutate({ id: subject.id, input }, { onSuccess: onClose });
    else create.mutate(input, { onSuccess: onClose });
  };

  return (
    <Modal open={open} onClose={onClose} title={`${subject ? "Edit" : "New"} ${labels.subject.singular.toLowerCase()}`}>
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Name *" htmlFor="subject-name" error={errors.name?.message}>
            <input id="subject-name" {...register("name")} placeholder="e.g. Mathematics" className={inputClass(Boolean(errors.name))} />
          </FormField>
          <FormField label="Code (optional)" htmlFor="subject-code" error={errors.code?.message}>
            <input id="subject-code" {...register("code")} placeholder="e.g. MTH101" className={inputClass(Boolean(errors.code))} />
          </FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label={`${labels.level.singular} (optional)`} htmlFor="subject-level" error={errors.gradeLevelId?.message}>
            <select id="subject-level" {...register("gradeLevelId")} className={inputClass(Boolean(errors.gradeLevelId))}>
              <option value="">— All {labels.level.plural.toLowerCase()} —</option>
              {levels?.map((level) => <option key={level.id} value={level.id}>{level.name}</option>)}
            </select>
          </FormField>
          <FormField label="Owned by (optional)" htmlFor="subject-unit" error={errors.unitId?.message}>
            <UnitSelect id="subject-unit" emptyLabel="— Whole institution —" hasError={Boolean(errors.unitId)} {...register("unitId")} />
          </FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Core or elective" htmlFor="subject-category" error={errors.category?.message}>
            <select id="subject-category" {...register("category")} className={inputClass(Boolean(errors.category))}>
              {SUBJECT_CATEGORY_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </FormField>
          <FormField label="Credit units (optional)" htmlFor="subject-credits" error={errors.creditUnits?.message}>
            <input id="subject-credits" inputMode="numeric" {...register("creditUnits")} placeholder="e.g. 3" className={inputClass(Boolean(errors.creditUnits))} />
          </FormField>
        </div>
        <FormField label="Description (optional)" htmlFor="subject-description" error={errors.description?.message}>
          <textarea id="subject-description" rows={2} {...register("description")} className={`${inputClass(Boolean(errors.description))} resize-none`} />
        </FormField>
        <FormActions onCancel={onClose} submitLabel={subject ? "Save changes" : "Create"} isPending={create.isPending || update.isPending} />
      </form>
    </Modal>
  );
};
