import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, Loader2 } from "lucide-react";

import Modal from "@/components/shared/Modal";
import { Button } from "@/components/ui/Button";
import { useDeleteGradeLevel } from "@/hooks/useAcademicRecordMutations";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { GRADE_DELETE_STUDENTS } from "@/lib/academic";
import { cn } from "@/lib/utils";
import { deleteGradeLevelSchema, type DeleteGradeLevelForm } from "@/schemas/academic";
import type { GradeLevel } from "@/types/class";

interface DeleteGradeLevelDialogProps {
  level: GradeLevel | null;
  onClose: () => void;
}

const OPTION_CLASS =
  "flex gap-3 rounded-lg border border-slate-200 p-3 cursor-pointer hover:bg-slate-50 has-[:checked]:border-primary has-[:checked]:bg-primary/5";

/** Confirms a level delete; when students are enrolled it asks whether to keep or delete their accounts. */
export const DeleteGradeLevelDialog = ({ level, onClose }: DeleteGradeLevelDialogProps) => {
  const { labels } = useSchoolLabels();
  const remove = useDeleteGradeLevel();
  const { register, handleSubmit, control } = useForm<DeleteGradeLevelForm>({
    resolver: zodResolver(deleteGradeLevelSchema),
    defaultValues: { students: GRADE_DELETE_STUDENTS.UNENROL },
  });

  const levelName = labels.level.singular.toLowerCase();
  const classNames = labels.class.plural.toLowerCase();
  const classCount = level?.classCount ?? 0;
  const studentCount = level?.studentCount ?? 0;
  const hasStudents = studentCount > 0;
  const isDeletingStudents = useWatch({ control, name: "students" }) === GRADE_DELETE_STUDENTS.DELETE;

  const submit = handleSubmit(({ students }) => {
    if (!level) return;
    remove.mutate({ id: level.id, students: hasStudents ? students : undefined }, { onSuccess: onClose });
  });

  return (
    <Modal open={level !== null} onClose={onClose} title={`Delete ${levelName}`} size="sm">
      <form onSubmit={submit} className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg flex-shrink-0 bg-red-50">
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-sm text-muted-foreground pt-1">
            Delete "{level?.name}"? Its {classCount} {classNames} will be deleted too.
          </p>
        </div>

        {hasStudents && (
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-foreground mb-2">
              {studentCount} student enrolment{studentCount === 1 ? "" : "s"} in this {levelName}, past years included
            </legend>
            <label className={OPTION_CLASS}>
              <input type="radio" value={GRADE_DELETE_STUDENTS.UNENROL} {...register("students")} className="mt-0.5 accent-primary" />
              <span className="text-sm">
                <span className="font-medium text-foreground">Keep the students</span>
                <span className="block text-muted-foreground">Take them out of the {classNames} and this {levelName}. Their accounts stay, ready to enrol again.</span>
              </span>
            </label>
            <label className={OPTION_CLASS}>
              <input type="radio" value={GRADE_DELETE_STUDENTS.DELETE} {...register("students")} className="mt-0.5 accent-primary" />
              <span className="text-sm">
                <span className="font-medium text-foreground">Delete the students too</span>
                <span className="block text-muted-foreground">Deletes the accounts of students enrolled only in this {levelName}. Students with records in another {levelName} are kept.</span>
              </span>
            </label>
          </fieldset>
        )}

        <div className="flex gap-2 justify-end">
          <Button variant="secondary" size="sm" onClick={onClose} disabled={remove.isPending}>
            Cancel
          </Button>
          <Button type="submit" variant="danger" size="sm" disabled={remove.isPending} className={cn(remove.isPending && "cursor-wait")}>
            {remove.isPending && <Loader2 className="animate-spin" />}
            {isDeletingStudents && hasStudents ? "Delete with students" : "Delete"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
