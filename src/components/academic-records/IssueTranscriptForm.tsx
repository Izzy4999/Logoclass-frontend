import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "@/components/academic/FormField";
import { useIssueTranscript } from "@/hooks/useIssueTranscript";
import { CARD, PRIMARY_BUTTON, inputClass } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import { issueTranscriptSchema, type IssueTranscriptForm as IssueValues } from "@/schemas/academic-records";

interface IssueTranscriptFormProps {
  studentId: string;
  /** A reissue needs a reason; the server refuses one without it. */
  isReissue: boolean;
}

export const IssueTranscriptForm = ({ studentId, isReissue }: IssueTranscriptFormProps) => {
  const issue = useIssueTranscript(studentId);
  const { register, handleSubmit, reset, setError, formState: { errors } } = useForm<IssueValues>({
    resolver: zodResolver(issueTranscriptSchema),
    defaultValues: { reason: "" },
  });

  const submit = ({ reason }: IssueValues): void => {
    if (isReissue && !reason) {
      setError("reason", { message: "Say why this version replaces the last one" });
      return;
    }
    issue.mutate(reason, { onSuccess: () => reset({ reason: "" }) });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className={cn(CARD, "space-y-3 p-5")}>
      <div>
        <h2 className="text-sm font-semibold">{isReissue ? "Issue a corrected version" : "Issue transcript"}</h2>
        <p className="text-xs text-muted-foreground">
          Freezes the record as it is now. Issued versions are never changed; a correction becomes the next version.
        </p>
      </div>
      {isReissue && (
        <FormField label="Reason *" htmlFor="transcript-reason" error={errors.reason?.message}>
          <input id="transcript-reason" {...register("reason")} placeholder="Corrected CHM 101 after remark" className={inputClass(Boolean(errors.reason))} />
        </FormField>
      )}
      <div className="flex justify-end">
        <button type="submit" disabled={issue.isPending} className={PRIMARY_BUTTON}>Issue version</button>
      </div>
    </form>
  );
};
