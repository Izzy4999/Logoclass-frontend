import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { markPaidSchema, type MarkPaidForm as MarkPaidValues } from "@/schemas/billing";

interface MarkPaidFormProps {
  isPending: boolean;
  onSubmit: (note: string) => void;
}

/** A bank transfer matched by hand: the note says which transfer, for the audit trail. */
export const MarkPaidForm = ({ isPending, onSubmit }: MarkPaidFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<MarkPaidValues>({
    resolver: zodResolver(markPaidSchema),
    defaultValues: { note: "" },
  });

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(values.note))} className="flex items-start gap-2">
      <label className="sr-only" htmlFor="mark-paid-note">Transfer details</label>
      <div>
        <input id="mark-paid-note" placeholder="Transfer ref" {...register("note")} className={inputClass(!!errors.note)} />
        {errors.note && <span className="mt-1 block text-xs text-destructive">{errors.note.message}</span>}
      </div>
      <Button type="submit" size="sm" variant="secondary" disabled={isPending} className="mt-1">Mark paid</Button>
    </form>
  );
};
