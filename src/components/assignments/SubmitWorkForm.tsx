import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { useSubmitWork } from "@/hooks/useMyAssignments";
import { inputClass } from "@/lib/form-styles";
import { submitWorkSchema, type SubmitWorkForm as SubmitWorkValues } from "@/schemas/assignment-submission";

interface SubmitWorkFormProps {
  assignmentId: string;
}

/** One link to the student's work (Drive, OneDrive, a shared doc). A submission is final once sent. */
export const SubmitWorkForm = ({ assignmentId }: SubmitWorkFormProps) => {
  const submit = useSubmitWork(assignmentId);
  const { register, handleSubmit, formState: { errors } } = useForm<SubmitWorkValues>({
    resolver: zodResolver(submitWorkSchema),
  });

  return (
    <form onSubmit={handleSubmit((values) => submit.mutate(values.fileUrl))} className="space-y-3">
      <label className="block text-[13px] font-medium">
        Link to your work
        <input type="url" placeholder="https://" {...register("fileUrl")} className={inputClass(!!errors.fileUrl)} />
        {errors.fileUrl && <span className="mt-1 block text-xs text-destructive">{errors.fileUrl.message}</span>}
      </label>
      <p className="text-xs text-muted-foreground">Make sure your teacher can open the link. You can submit once.</p>
      <Button type="submit" disabled={submit.isPending}>
        {submit.isPending ? "Submitting…" : "Submit work"}
      </Button>
    </form>
  );
};
