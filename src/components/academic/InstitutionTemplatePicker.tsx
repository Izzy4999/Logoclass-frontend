import { useState } from "react";
import { Building, Check, GraduationCap, Rocket, type LucideIcon } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { SchoolStagesDialog } from "@/components/academic/SchoolStagesDialog";
import { useApplyTemplate } from "@/hooks/useApplyTemplate";
import { useInstitutionTemplates } from "@/hooks/useInstitutionTemplates";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { CARD, PRIMARY_BUTTON } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { InstitutionTemplate, InstitutionType } from "@/types/academic";

const TEMPLATE_ICON: Record<InstitutionType, LucideIcon> = {
  SCHOOL: Building,
  UNIVERSITY: GraduationCap,
  ACADEMY: Rocket,
};

/** The chain a learner sits in, e.g. Faculty → Department → Programme → Level → Group. */
const structureOf = ({ labels, levels }: InstitutionTemplate): string =>
  [...labels.units, ...(levels.length > 0 ? [labels.level.singular] : []), labels.class.singular].join(" → ");

const applyMessage = (template: InstitutionTemplate): string =>
  `Your screens will say ${template.labels.level.plural}, ${template.labels.class.plural}, ${template.labels.subject.plural} and ${template.labels.term.plural}. ` +
  (template.levels.length > 0
    ? `If you have no levels yet, ${template.levels.join(", ")} are added. `
    : "") +
  "Nothing you have already set up is changed or removed.";

export const InstitutionTemplatePicker = () => {
  const { data: templates, isLoading, isError, refetch } = useInstitutionTemplates();
  const { institutionType } = useSchoolLabels();
  const apply = useApplyTemplate();
  const [chosen, setChosen] = useState<InstitutionTemplate | null>(null);

  if (isLoading) return <LoadingSpinner className="py-10" />;
  if (isError || !templates) {
    return (
      <EmptyState
        title="Could not load the templates"
        description="Check your connection and try again."
        action={<button type="button" onClick={() => refetch()} className={PRIMARY_BUTTON}>Retry</button>}
      />
    );
  }

  return (
    <section aria-labelledby="template-heading">
      <h2 id="template-heading" className="font-semibold text-foreground">Institution type</h2>
      <p className="text-sm text-muted-foreground mt-0.5 mb-4">
        Pick the template closest to how you run. It sets the words on every screen and starter levels; you can change both after.
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        {templates.map((template) => {
          const Icon = TEMPLATE_ICON[template.type];
          const isCurrent = template.type === institutionType;
          return (
            <button
              key={template.type}
              type="button"
              onClick={() => setChosen(template)}
              aria-pressed={isCurrent}
              className={cn(
                CARD,
                "relative text-left p-4 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                isCurrent && "border-primary ring-1 ring-primary/30",
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className={cn("p-2 rounded-lg", isCurrent ? "bg-primary text-white" : "bg-primary/5 text-primary")}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-semibold text-sm text-foreground">{template.name}</span>
                {isCurrent && (
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-primary">
                    <Check className="h-3.5 w-3.5" /> Current
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{template.description}</p>
              <p className="text-xs text-foreground/70 mt-3 font-mono">
                {structureOf(template)}
              </p>
            </button>
          );
        })}
      </div>

      {chosen?.stages && (
        <SchoolStagesDialog
          template={chosen}
          isPending={apply.isPending}
          onClose={() => setChosen(null)}
          onApply={(stages) => apply.mutate({ type: chosen.type, stages }, { onSettled: () => setChosen(null) })}
        />
      )}
      <ConfirmDialog
        open={chosen !== null && !chosen.stages}
        onClose={() => setChosen(null)}
        onConfirm={() => chosen && apply.mutate({ type: chosen.type }, { onSettled: () => setChosen(null) })}
        loading={apply.isPending}
        variant="warning"
        title={`Use the ${chosen?.name.toLowerCase() ?? ""} template?`}
        message={chosen ? applyMessage(chosen) : ""}
        confirmLabel="Apply template"
      />
    </section>
  );
};
