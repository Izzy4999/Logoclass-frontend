import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import InfiniteSelect from "@/components/shared/InfiniteSelect";
import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { UnitSelect } from "@/components/academic/UnitSelect";
import { fetchUsersPage } from "@/api/academic";
import { useClassMutations } from "@/hooks/useAcademicRecordMutations";
import { useGradeLevels } from "@/hooks/useGradeLevels";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { CLASS_STATUS_OPTIONS, PROGRAMME_LABEL } from "@/lib/academic";
import { classFormOf, classInputOf } from "@/lib/academic-forms";
import { inputClass } from "@/lib/form-styles";
import { classSchema, type ClassForm } from "@/schemas/academic";
import type { ClassSection } from "@/types/class";
import type { User } from "@/types/user";

interface ClassFormModalProps {
  open: boolean;
  klass: ClassSection | null;
  onClose: () => void;
}

const TEACHER_QUERY_KEY = ["users", "teacher-select"];

export const ClassFormModal = ({ open, klass, onClose }: ClassFormModalProps) => {
  const { labels, usesCohorts, usesProgrammes } = useSchoolLabels();
  const { data: levels } = useGradeLevels();
  const { create, update } = useClassMutations();
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<ClassForm>({
    resolver: zodResolver(classSchema),
    defaultValues: classFormOf(klass),
  });

  useEffect(() => {
    if (open) reset(classFormOf(klass));
  }, [open, klass, reset]);

  const submit = (form: ClassForm): void => {
    const input = classInputOf(form);
    if (klass) update.mutate({ id: klass.id, input }, { onSuccess: onClose });
    else create.mutate(input, { onSuccess: onClose });
  };

  const noun = labels.class.singular.toLowerCase();

  return (
    <Modal open={open} onClose={onClose} title={`${klass ? "Edit" : "New"} ${noun}`} size="lg">
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Name *" htmlFor="class-name" error={errors.name?.message}>
            <input id="class-name" {...register("name")} placeholder={usesCohorts ? "e.g. Cohort 3" : "e.g. SS1A"} className={inputClass(Boolean(errors.name))} />
          </FormField>
          <FormField label="Section (optional)" htmlFor="class-section" error={errors.section?.message}>
            <input id="class-section" {...register("section")} placeholder="e.g. A" className={inputClass(Boolean(errors.section))} />
          </FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label={`${labels.level.singular} (optional)`} htmlFor="class-level" error={errors.gradeLevelId?.message}>
            <select id="class-level" {...register("gradeLevelId")} className={inputClass(Boolean(errors.gradeLevelId))}>
              <option value="">— None —</option>
              {levels?.map((level) => <option key={level.id} value={level.id}>{level.name}</option>)}
            </select>
          </FormField>
          {usesProgrammes && (
            <FormField label={`${PROGRAMME_LABEL} (optional)`} htmlFor="class-unit" error={errors.unitId?.message}>
              <UnitSelect id="class-unit" emptyLabel="— None —" hasError={Boolean(errors.unitId)} {...register("unitId")} />
            </FormField>
          )}
        </div>
        <FormField label="Teacher *" htmlFor="class-teacher" error={errors.teacherId?.message}>
          <Controller
            control={control}
            name="teacherId"
            render={({ field }) => (
              <InfiniteSelect<User>
                value={field.value}
                onChange={(id) => field.onChange(id)}
                placeholder="Search and select teacher…"
                queryKey={TEACHER_QUERY_KEY}
                fetcher={fetchUsersPage}
                getLabel={(user) => `${user.firstName} ${user.lastName}`}
                getValue={(user) => user.id}
                getSublabel={(user) => user.email}
                enabled={open}
                className="mt-1"
              />
            )}
          />
        </FormField>
        <fieldset className="grid grid-cols-2 gap-3 md:grid-cols-4 pt-1">
          <legend className="sr-only">Dates and size</legend>
          {usesCohorts && (
            <>
              <FormField label="Starts" htmlFor="class-start" error={errors.startDate?.message}>
                <input id="class-start" type="date" {...register("startDate")} className={inputClass(Boolean(errors.startDate))} />
              </FormField>
              <FormField label="Ends" htmlFor="class-end" error={errors.endDate?.message}>
                <input id="class-end" type="date" {...register("endDate")} className={inputClass(Boolean(errors.endDate))} />
              </FormField>
            </>
          )}
          <FormField label="Capacity" htmlFor="class-capacity" error={errors.capacity?.message}>
            <input id="class-capacity" inputMode="numeric" {...register("capacity")} placeholder="e.g. 30" className={inputClass(Boolean(errors.capacity))} />
          </FormField>
          {usesCohorts && (
            <FormField label="Status" htmlFor="class-status" error={errors.status?.message}>
              <select id="class-status" {...register("status")} className={inputClass(Boolean(errors.status))}>
                {CLASS_STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </FormField>
          )}
        </fieldset>
        <FormActions onCancel={onClose} submitLabel={klass ? "Save changes" : `Create ${noun}`} isPending={create.isPending || update.isPending} />
      </form>
    </Modal>
  );
};
