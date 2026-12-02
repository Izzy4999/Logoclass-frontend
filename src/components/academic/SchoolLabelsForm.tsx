import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { FormField } from "@/components/academic/FormField";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { useUpdateSchoolLabels } from "@/hooks/useUpdateSchoolLabels";
import { formatNameList, LABEL_KEY_DESCRIPTION, LABEL_KEYS, parseNameList } from "@/lib/academic";
import { CARD, inputClass, PRIMARY_BUTTON } from "@/lib/form-styles";
import { schoolLabelsSchema, type SchoolLabelsForm as LabelsFormValues } from "@/schemas/academic";
import type { SchoolLabels } from "@/types/academic";

const toForm = (labels: SchoolLabels): LabelsFormValues => ({
  ...labels,
  units: formatNameList(labels.units),
  curriculum: formatNameList(labels.curriculum),
});

const fromForm = (values: LabelsFormValues): SchoolLabels => ({
  ...values,
  units: parseNameList(values.units),
  curriculum: parseNameList(values.curriculum),
});

export const SchoolLabelsForm = () => {
  const { labels } = useSchoolLabels();
  const save = useUpdateSchoolLabels();
  const { register, handleSubmit, reset, formState: { errors, isDirty } } = useForm<LabelsFormValues>({
    resolver: zodResolver(schoolLabelsSchema),
    defaultValues: toForm(labels),
  });

  useEffect(() => {
    reset(toForm(labels));
  }, [labels, reset]);

  return (
    <section aria-labelledby="labels-heading" className={CARD}>
      <form onSubmit={handleSubmit((values) => save.mutate(fromForm(values)))}>
        <header className="px-5 py-4 border-b border-slate-100">
          <h2 id="labels-heading" className="font-semibold text-foreground">Words on your screens</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Menus, page titles and forms use these names.</p>
        </header>
        <div className="divide-y divide-slate-100">
          {LABEL_KEYS.map((key) => (
            <div key={key} className="grid gap-3 px-5 py-3 md:grid-cols-[1fr_1fr_1fr] md:items-start">
              <p className="text-xs text-muted-foreground md:pt-6">{LABEL_KEY_DESCRIPTION[key]}</p>
              <FormField label="One" htmlFor={`label-${key}-singular`} error={errors[key]?.singular?.message}>
                <input id={`label-${key}-singular`} {...register(`${key}.singular`)} className={inputClass(Boolean(errors[key]?.singular))} />
              </FormField>
              <FormField label="Many" htmlFor={`label-${key}-plural`} error={errors[key]?.plural?.message}>
                <input id={`label-${key}-plural`} {...register(`${key}.plural`)} className={inputClass(Boolean(errors[key]?.plural))} />
              </FormField>
            </div>
          ))}
          <div className="grid gap-3 px-5 py-3 md:grid-cols-2">
            <FormField label="Structure types, top down" htmlFor="label-units" error={errors.units?.message} hint="Comma separated, e.g. Faculty, Department, Programme">
              <input id="label-units" {...register("units")} className={inputClass(Boolean(errors.units))} />
            </FormField>
            <FormField label="Curriculum types, top down" htmlFor="label-curriculum" error={errors.curriculum?.message} hint="Comma separated, e.g. Module, Unit">
              <input id="label-curriculum" {...register("curriculum")} className={inputClass(Boolean(errors.curriculum))} />
            </FormField>
          </div>
        </div>
        <footer className="flex justify-end px-5 py-3 border-t border-slate-100 bg-slate-50/50 rounded-b-xl">
          <button type="submit" disabled={!isDirty || save.isPending} className={PRIMARY_BUTTON}>
            {save.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Save labels
          </button>
        </footer>
      </form>
    </section>
  );
};
