import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { useStudyPartnerSettings, useUpdateStudyPartnerSettings } from "@/hooks/useStudyPartnerSettings";
import { DAILY_LIMIT_MAX, HELP_LEVEL_LABEL, HELP_LEVELS } from "@/lib/study-partner";
import { studyPartnerSettingsSchema, type StudyPartnerSettingsForm } from "@/schemas/study-partner";

const FIELD_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

/** The school's study-partner rules: help for set work with no level of its own, and the daily question limit. */
export function StudyPartnerSettingsPanel() {
  const settings = useStudyPartnerSettings();
  const save = useUpdateStudyPartnerSettings();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<StudyPartnerSettingsForm>({ resolver: zodResolver(studyPartnerSettingsSchema) });

  useEffect(() => {
    if (settings.data) reset(settings.data);
  }, [settings.data, reset]);

  return (
    <section
      aria-labelledby="study-partner-settings-heading"
      className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-start gap-4">
        <span className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary">
          <GraduationCap className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <h2 id="study-partner-settings-heading" className="text-sm font-semibold">
            AI study partner rules
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The study partner is closed during tests. When a question matches a student's open assignment, quiz or exam,
            it gives the help the teacher chose for that work, or this default.
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit((values) => save.mutate(values))} className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sp-default-level" className="text-xs font-medium text-muted-foreground">
            Default help for set work
          </label>
          <select id="sp-default-level" {...register("defaultHelpLevel")} className={`mt-1 ${FIELD_CLASS}`}>
            {HELP_LEVELS.map((level) => (
              <option key={level} value={level}>
                {HELP_LEVEL_LABEL[level]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sp-daily-limit" className="text-xs font-medium text-muted-foreground">
            Questions per person per day
          </label>
          <input
            id="sp-daily-limit"
            type="number"
            min={0}
            max={DAILY_LIMIT_MAX}
            {...register("dailyQuestionLimit", { valueAsNumber: true })}
            aria-invalid={errors.dailyQuestionLimit ? true : undefined}
            className={`mt-1 ${FIELD_CLASS}`}
          />
          {errors.dailyQuestionLimit && (
            <p className="mt-1 text-xs text-destructive">{errors.dailyQuestionLimit.message}</p>
          )}
        </div>
        <div className="sm:col-span-2 flex justify-end">
          <Button type="submit" disabled={!isDirty || save.isPending || !settings.data}>
            Save rules
          </Button>
        </div>
      </form>
    </section>
  );
}
