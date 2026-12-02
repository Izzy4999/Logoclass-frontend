import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles } from "lucide-react";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { useDraftReportComment } from "@/hooks/useDraftReportComment";
import { useResultsSelection } from "@/hooks/useResultsSelection";
import { useSaveComments } from "@/hooks/useSaveComments";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { inputClass } from "@/lib/form-styles";
import { FEATURE, userHasFeature } from "@/lib/features";
import { MAX_COMMENT_LENGTH } from "@/lib/results";
import { commentsSchema, type CommentsForm } from "@/schemas/results";
import type { TermReportSummary } from "@/types/result";

interface CommentsFormModalProps {
  report: TermReportSummary | null;
  /** The class teacher, or a results manager, writes the class teacher comment. */
  canWriteTeacherComment: boolean;
  onClose: () => void;
}

const formOf = (report: TermReportSummary | null): CommentsForm => ({
  teacherComment: report?.teacherComment ?? "",
  principalComment: report?.principalComment ?? "",
});

export const CommentsFormModal = ({ report, canWriteTeacherComment, onClose }: CommentsFormModalProps) => {
  const { user, can } = useAuth();
  const { labels } = useSchoolLabels();
  const { classTerm } = useResultsSelection();
  const save = useSaveComments();
  const canWritePrincipal = can("APPROVE_RESULTS");
  const draft = useDraftReportComment();
  const canDraft = canWriteTeacherComment && userHasFeature(user, FEATURE.AI_TOOLS);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<CommentsForm>({
    resolver: zodResolver(commentsSchema),
    defaultValues: formOf(report),
  });

  useEffect(() => {
    reset(formOf(report));
  }, [report, reset]);

  const submit = (form: CommentsForm): void => {
    if (!report || !classTerm) return;
    save.mutate(
      {
        ...classTerm,
        studentId: report.studentId,
        ...(canWriteTeacherComment && { teacherComment: form.teacherComment }),
        ...(canWritePrincipal && { principalComment: form.principalComment }),
      },
      { onSuccess: onClose },
    );
  };

  const fillDraft = (): void => {
    if (!report || !classTerm) return;
    draft.mutate(
      { ...classTerm, studentId: report.studentId },
      { onSuccess: (text) => setValue("teacherComment", text, { shouldDirty: true }) },
    );
  };

  return (
    <Modal open={report !== null} onClose={onClose} title={report ? `Comments for ${report.firstName} ${report.lastName}` : "Comments"}>
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <FormField
          label={`${labels.class.singular} teacher's comment`}
          htmlFor="teacher-comment"
          error={errors.teacherComment?.message}
          hint={canWriteTeacherComment ? `Up to ${MAX_COMMENT_LENGTH} characters` : `Written by the ${labels.class.singular.toLowerCase()} teacher`}
        >
          <textarea id="teacher-comment" rows={3} readOnly={!canWriteTeacherComment} {...register("teacherComment")} className={`${inputClass(Boolean(errors.teacherComment))} resize-none`} />
        </FormField>
        {canDraft && (
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">Drafted from this pupil's term results; edit it before saving.</p>
            <Button variant="secondary" size="sm" onClick={fillDraft} disabled={draft.isPending}>
              <Sparkles aria-hidden />
              {draft.isPending ? "Drafting…" : "Draft with AI"}
            </Button>
          </div>
        )}
        <FormField
          label="Principal's comment"
          htmlFor="principal-comment"
          error={errors.principalComment?.message}
          hint={canWritePrincipal ? `Up to ${MAX_COMMENT_LENGTH} characters` : "Written by the principal"}
        >
          <textarea id="principal-comment" rows={3} readOnly={!canWritePrincipal} {...register("principalComment")} className={`${inputClass(Boolean(errors.principalComment))} resize-none`} />
        </FormField>
        <FormActions onCancel={onClose} submitLabel="Save comments" isPending={save.isPending} />
      </form>
    </Modal>
  );
};
