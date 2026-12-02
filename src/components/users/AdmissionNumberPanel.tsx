import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { useSetAdmissionNumber } from "@/hooks/useSetAdmissionNumber";
import { inputClass } from "@/lib/form-styles";
import { admissionNumberFormSchema, type AdmissionNumberForm } from "@/schemas/user";

interface AdmissionNumberPanelProps {
  userId: string;
  admissionNumber: string | null | undefined;
}

/** A pupil's admission number, which they sign in with on the school's page together with their password. */
export const AdmissionNumberPanel = ({ userId, admissionNumber }: AdmissionNumberPanelProps) => {
  const save = useSetAdmissionNumber(userId);
  const { register, handleSubmit, formState: { errors, isDirty } } = useForm<AdmissionNumberForm>({
    resolver: zodResolver(admissionNumberFormSchema),
    values: { admissionNumber: admissionNumber ?? "" },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => save.mutate(values.admissionNumber))}
      className="rounded-lg border p-6"
      noValidate
    >
      <label htmlFor="admission-number" className="text-sm font-medium text-foreground">Admission number</label>
      <p className="text-[13px] text-muted-foreground">
        {admissionNumber ? "Used to sign in on your school's page." : "Not set yet: this pupil can only sign in by email."}
      </p>
      <div className="mt-1 flex items-start gap-2">
        <div className="flex-1">
          <input
            id="admission-number"
            {...register("admissionNumber")}
            spellCheck={false}
            placeholder="e.g. GFA/2024/017"
            aria-invalid={Boolean(errors.admissionNumber)}
            className={`${inputClass(Boolean(errors.admissionNumber))} font-mono uppercase placeholder:normal-case placeholder:font-sans`}
          />
          {errors.admissionNumber && (
            <p className="mt-1 text-xs font-medium text-destructive">{errors.admissionNumber.message}</p>
          )}
        </div>
        <Button type="submit" className="mt-1" disabled={!isDirty || save.isPending}>
          {save.isPending && <Loader2 className="animate-spin" aria-hidden="true" />}
          Save
        </Button>
      </div>
    </form>
  );
};
