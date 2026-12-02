import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { reasonSchema, type ReasonForm as ReasonValues } from "@/schemas/fees";

interface ReasonFormProps {
  label: string;
  submitLabel: string;
  danger?: boolean;
  isPending: boolean;
  onSubmit: (reason: string) => void;
  onCancel: () => void;
}

/** Voids, reversals and report-card overrides each record why, for the audit log. */
export const ReasonForm = ({ label, submitLabel, danger, isPending, onSubmit, onCancel }: ReasonFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<ReasonValues>({ resolver: zodResolver(reasonSchema) });

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(values.reason))} className="space-y-3">
      <label className="block text-[13px] font-medium">
        {label}
        <textarea rows={2} {...register("reason")} className={inputClass(!!errors.reason)} />
      </label>
      {errors.reason && <p className="text-xs text-destructive">{errors.reason.message}</p>}
      <div className="flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
        <Button type="submit" size="sm" variant={danger ? "danger" : "primary"} disabled={isPending}>{submitLabel}</Button>
      </div>
    </form>
  );
};
