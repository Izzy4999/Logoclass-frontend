import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { StudentSearchSelect } from "@/components/academic-records/StudentSearchSelect";
import { FormField } from "@/components/academic/FormField";
import { useClassOptions } from "@/hooks/useClassOptions";
import { useEnrolLearner } from "@/hooks/useProgrammeEnrolments";
import { PRIMARY_BUTTON, inputClass } from "@/lib/form-styles";
import { enrolLearnerSchema, type EnrolLearnerForm as EnrolValues } from "@/schemas/academy";
import type { DeliveryMode } from "@/types/academy";

interface EnrolLearnerFormProps {
  unitId: string;
  mode: DeliveryMode;
}

export const EnrolLearnerForm = ({ unitId, mode }: EnrolLearnerFormProps) => {
  const enrol = useEnrolLearner(unitId);
  const { data: classes = [] } = useClassOptions();
  const groups = classes.filter((c) => c.unit?.id === unitId && c.status !== "COMPLETED");
  const { control, register, handleSubmit, reset, formState: { errors } } = useForm<EnrolValues>({
    resolver: zodResolver(enrolLearnerSchema),
    defaultValues: { studentId: "", classId: "" },
  });

  const submit = (form: EnrolValues): void =>
    enrol.mutate(
      { studentId: form.studentId, ...(form.classId && { classId: form.classId }) },
      { onSuccess: () => reset({ studentId: "", classId: "" }) },
    );

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap items-end gap-3">
      <FormField label="Learner *" htmlFor="enrol-learner" error={errors.studentId?.message}>
        <Controller control={control} name="studentId" render={({ field }) => <StudentSearchSelect value={field.value} onChange={field.onChange} />} />
      </FormField>
      {mode !== "SELF_PACED" && (
        <FormField label={mode === "COHORT" ? "Cohort *" : "Group *"} htmlFor="enrol-group" error={errors.classId?.message}>
          <select id="enrol-group" {...register("classId")} className={inputClass(false)}>
            <option value="">Choose…</option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </FormField>
      )}
      <button type="submit" disabled={enrol.isPending} className={PRIMARY_BUTTON}>Enrol</button>
    </form>
  );
};
