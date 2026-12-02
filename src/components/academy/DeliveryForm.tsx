import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "@/components/academic/FormField";
import { useProgrammeDelivery, useSaveProgrammeDelivery } from "@/hooks/useProgrammeDelivery";
import { DELIVERY_MODE_LABEL, DELIVERY_MODES } from "@/lib/academy";
import { CARD, PRIMARY_BUTTON, inputClass } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import { deliverySchema, type DeliveryForm as DeliveryValues } from "@/schemas/academy";
import type { ProgrammeDelivery } from "@/types/academy";

const EMPTY: DeliveryValues = { mode: "SELF_PACED", lengthDays: "", minLessonsPct: "100", minAverageScore: "", minAttendancePct: "" };

const valuesOf = (delivery: ProgrammeDelivery | null | undefined): DeliveryValues =>
  delivery
    ? {
        mode: delivery.mode,
        lengthDays: delivery.lengthDays === null ? "" : String(delivery.lengthDays),
        minLessonsPct: String(delivery.minLessonsPct),
        minAverageScore: delivery.minAverageScore === null ? "" : String(delivery.minAverageScore),
        minAttendancePct: delivery.minAttendancePct === null ? "" : String(delivery.minAttendancePct),
      }
    : EMPTY;

const optionalNumber = (value: string): number | undefined => (value === "" ? undefined : Number(value));

export const DeliveryForm = ({ unitId }: { unitId: string }) => {
  const delivery = useProgrammeDelivery(unitId);
  const save = useSaveProgrammeDelivery(unitId);
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<DeliveryValues>({
    resolver: zodResolver(deliverySchema),
    defaultValues: EMPTY,
  });
  const mode = watch("mode");

  useEffect(() => {
    if (delivery.isSuccess) reset(valuesOf(delivery.data));
  }, [delivery.isSuccess, delivery.data, reset]);

  const submit = (form: DeliveryValues): void =>
    save.mutate({
      mode: form.mode,
      lengthDays: optionalNumber(form.lengthDays),
      minLessonsPct: Number(form.minLessonsPct),
      minAverageScore: optionalNumber(form.minAverageScore),
      minAttendancePct: optionalNumber(form.minAttendancePct),
    });

  return (
    <form onSubmit={handleSubmit(submit)} className={cn(CARD, "space-y-4 p-5")}>
      <div>
        <h2 className="text-sm font-semibold">Delivery and completion</h2>
        <p className="text-xs text-muted-foreground">
          How learners take this programme, and what they must reach for a certificate. Leave a minimum empty to skip it.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <FormField label="Mode *" htmlFor="delivery-mode" error={errors.mode?.message}>
          <select id="delivery-mode" {...register("mode")} className={inputClass(Boolean(errors.mode))}>
            {DELIVERY_MODES.map((m) => (
              <option key={m} value={m}>{DELIVERY_MODE_LABEL[m]}</option>
            ))}
          </select>
        </FormField>
        <FormField label={mode === "COHORT" ? "Length (cohort dates)" : "Access length, days *"} htmlFor="delivery-length" error={errors.lengthDays?.message}>
          <input id="delivery-length" inputMode="numeric" disabled={mode === "COHORT"} {...register("lengthDays")} className={inputClass(Boolean(errors.lengthDays))} />
        </FormField>
        <FormField label="Lessons completed, % *" htmlFor="delivery-lessons" error={errors.minLessonsPct?.message}>
          <input id="delivery-lessons" inputMode="numeric" {...register("minLessonsPct")} className={inputClass(Boolean(errors.minLessonsPct))} />
        </FormField>
        <FormField label="Average quiz score, %" htmlFor="delivery-score" error={errors.minAverageScore?.message}>
          <input id="delivery-score" inputMode="decimal" {...register("minAverageScore")} className={inputClass(Boolean(errors.minAverageScore))} />
        </FormField>
        <FormField label="Attendance, %" htmlFor="delivery-attendance" error={errors.minAttendancePct?.message}>
          <input id="delivery-attendance" inputMode="numeric" disabled={mode === "SELF_PACED"} {...register("minAttendancePct")} className={inputClass(Boolean(errors.minAttendancePct))} />
        </FormField>
      </div>
      <div className="flex justify-end">
        <button type="submit" disabled={save.isPending} className={PRIMARY_BUTTON}>Save delivery</button>
      </div>
    </form>
  );
};
