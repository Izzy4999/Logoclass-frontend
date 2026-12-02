import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "@/components/shared/Modal";
import { FormActions } from "@/components/academic/FormActions";
import { FormField } from "@/components/academic/FormField";
import { useSheetWorkflow } from "@/hooks/useSheetWorkflow";
import { inputClass } from "@/lib/form-styles";
import { SCORE_STATUS_OPTIONS } from "@/lib/results";
import { correctionSchema, type CorrectionForm } from "@/schemas/results";
import type { ScoreValue } from "@/types/result";

export interface CorrectionTarget {
  resultId: string;
  studentName: string;
  componentId: string;
  componentName: string;
  maxScore: string;
  current: ScoreValue | undefined;
}

interface CorrectionFormModalProps {
  target: CorrectionTarget | null;
  onClose: () => void;
}

const formOf = (target: CorrectionTarget | null): CorrectionForm => ({
  status: target?.current?.status ?? "SCORED",
  score: target?.current?.score ? String(Number(target.current.score)) : "",
  reason: "",
  maxScore: target?.maxScore ?? "0",
});

export const CorrectionFormModal = ({ target, onClose }: CorrectionFormModalProps) => {
  const { correct } = useSheetWorkflow();
  const { register, handleSubmit, reset, control, formState: { errors } } = useForm<CorrectionForm>({
    resolver: zodResolver(correctionSchema),
    defaultValues: formOf(target),
  });

  useEffect(() => {
    reset(formOf(target));
  }, [target, reset]);

  const scored = useWatch({ control, name: "status" }) === "SCORED";
  const submit = (form: CorrectionForm): void => {
    if (!target) return;
    correct.mutate(
      {
        resultId: target.resultId,
        componentId: target.componentId,
        status: form.status,
        reason: form.reason,
        ...(form.status === "SCORED" && { score: form.score }),
      },
      { onSuccess: onClose },
    );
  };

  return (
    <Modal open={target !== null} onClose={onClose} title="Correct a published score">
      {target && (
        <form onSubmit={handleSubmit(submit)} className="space-y-3">
          <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
            {target.studentName} · {target.componentName} (out of {Number(target.maxScore)}). The change, its reason and your name go into the audit log, and totals, grades and positions are worked out again.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Status" htmlFor="correction-status" error={errors.status?.message}>
              <select id="correction-status" {...register("status")} className={inputClass(Boolean(errors.status))}>
                {SCORE_STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </FormField>
            <FormField label="Score" htmlFor="correction-score" error={errors.score?.message}>
              <input id="correction-score" inputMode="decimal" disabled={!scored} {...register("score")} className={inputClass(Boolean(errors.score))} />
            </FormField>
          </div>
          <FormField label="Reason *" htmlFor="correction-reason" error={errors.reason?.message}>
            <textarea id="correction-reason" rows={3} {...register("reason")} placeholder="e.g. Exam script found after publication" className={`${inputClass(Boolean(errors.reason))} resize-none`} />
          </FormField>
          <FormActions onCancel={onClose} submitLabel="Correct score" isPending={correct.isPending} />
        </form>
      )}
    </Modal>
  );
};
