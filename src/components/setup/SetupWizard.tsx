import { useState, type ReactNode } from "react";
import { FormProvider, useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { ArmsStep } from "@/components/setup/ArmsStep";
import { GradingStep } from "@/components/setup/GradingStep";
import { ReviewStep } from "@/components/setup/ReviewStep";
import { SessionStep } from "@/components/setup/SessionStep";
import { SetupDone } from "@/components/setup/SetupDone";
import { SetupProgress } from "@/components/setup/SetupProgress";
import { StagesStep } from "@/components/setup/StagesStep";
import { SubjectsStep } from "@/components/setup/SubjectsStep";
import { Button } from "@/components/ui/Button";
import { useQuickSetupDefaults, useRunQuickSetup } from "@/hooks/useQuickSetup";
import { initialSetupForm, toQuickSetupInput } from "@/lib/quick-setup";
import { cn } from "@/lib/utils";
import { quickSetupSchema, type QuickSetupForm } from "@/schemas/quick-setup";
import type { QuickSetupDefaults } from "@/types/academic";

const STEPS: { title: string; fields: FieldPath<QuickSetupForm>[] }[] = [
  { title: "Stages", fields: ["stages"] },
  { title: "Class arms", fields: ["arms"] },
  { title: "Subjects", fields: ["subjects"] },
  { title: "Session", fields: ["year"] },
  { title: "Grades and CA", fields: ["gradePreset", "components"] },
  { title: "Review", fields: [] },
];
const LAST_STEP = STEPS.length - 1;

const WizardForm = ({ defaults, nextAction }: { defaults: QuickSetupDefaults; nextAction: ReactNode }) => {
  const form = useForm<QuickSetupForm>({ resolver: zodResolver(quickSetupSchema), defaultValues: initialSetupForm(defaults) });
  const run = useRunQuickSetup();
  const [step, setStep] = useState(0);

  if (run.isPending) return <SetupProgress />;
  if (run.data) return <SetupDone result={run.data} nextAction={nextAction} />;

  const next = async (): Promise<void> => {
    if (await form.trigger(STEPS[step].fields)) setStep(step + 1);
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit((values) => run.mutate(toQuickSetupInput(values)))} className="space-y-6">
        <ol className="flex flex-wrap gap-2" aria-label="Setup steps">
          {STEPS.map((item, index) => (
            <li
              key={item.title}
              aria-current={index === step ? "step" : undefined}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                index === step ? "bg-primary text-primary-foreground" : index < step ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground",
              )}
            >
              {index + 1}. {item.title}
            </li>
          ))}
        </ol>

        {step === 0 && <StagesStep stages={defaults.stages} />}
        {step === 1 && <ArmsStep stages={defaults.stages} />}
        {step === 2 && <SubjectsStep stages={defaults.stages} />}
        {step === 3 && <SessionStep />}
        {step === 4 && <GradingStep presets={defaults.gradePresets} />}
        {step === LAST_STEP && <ReviewStep stages={defaults.stages} presets={defaults.gradePresets} />}

        <div className="flex justify-between border-t border-border pt-4">
          <Button type="button" variant="secondary" onClick={() => setStep(step - 1)} disabled={step === 0}>
            Back
          </Button>
          {step < LAST_STEP ? (
            <Button type="button" onClick={() => void next()}>Continue</Button>
          ) : (
            <Button type="submit">Set up the school</Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
};

/** The "we set things up for you" walkthrough; `nextAction` is shown when it finishes, e.g. a link to the uploads. */
export const SetupWizard = ({ nextAction }: { nextAction: ReactNode }) => {
  const { data: defaults, isLoading, isError, refetch } = useQuickSetupDefaults();
  if (isLoading) return <LoadingSpinner className="py-10" />;
  if (isError || !defaults) {
    return (
      <EmptyState
        title="Could not load the setup choices"
        description="Check your connection and try again."
        action={<Button onClick={() => void refetch()}>Retry</Button>}
      />
    );
  }
  return <WizardForm defaults={defaults} nextAction={nextAction} />;
};
