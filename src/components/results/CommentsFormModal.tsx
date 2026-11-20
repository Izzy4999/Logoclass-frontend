import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { useAuth } from "@/hooks/useAuth";
import { useResultsSelection } from "@/hooks/useResultsSelection";
import { useSaveComments } from "@/hooks/useSaveComments";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { inputClass } from "@/lib/form-styles";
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
  const { can } = useAuth();
  const { labels } = useSchoolLabels();
  const { classTerm } = useResultsSelection();
  const save = useSaveComments();
  const canWritePrincipal = can("APPROVE_RESULTS");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CommentsForm>({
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
