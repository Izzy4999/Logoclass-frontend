import { useState } from "react";
import { GraduationCap } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useSetHelpLevel } from "@/hooks/useSetHelpLevel";
import { useStudyPartnerSettings } from "@/hooks/useStudyPartnerSettings";
import { FEATURE, userHasFeature } from "@/lib/features";
import { HELP_LEVEL_LABEL, HELP_LEVELS, SCHOOL_DEFAULT_OPTION } from "@/lib/study-partner";
import type { Permission } from "@/types/role";
import type { AiAssessmentKind, AiHelpLevel } from "@/types/study-partner";

const MANAGE_PERMISSION: Record<AiAssessmentKind, Permission> = {
  ASSIGNMENT: "MANAGE_ASSIGNMENTS",
  QUIZ: "MANAGE_QUIZZES",
  EXAM: "MANAGE_EXAMS",
};

interface AiHelpLevelPanelProps {
  kind: AiAssessmentKind;
  id: string;
  current: AiHelpLevel | null;
}

/** Teachers choose how much the study partner helps when a student asks about this piece of set work. */
export function AiHelpLevelPanel({ kind, id, current }: AiHelpLevelPanelProps) {
  const { user, can } = useAuth();
  const enabled = userHasFeature(user, FEATURE.AI_STUDY_PARTNER) && can(MANAGE_PERMISSION[kind]);
  const settings = useStudyPartnerSettings();
  const setLevel = useSetHelpLevel(kind, id);
  const [value, setValue] = useState<AiHelpLevel | null>(current);

  if (!enabled) return null;
  const schoolDefault = settings.data ? HELP_LEVEL_LABEL[settings.data.defaultHelpLevel] : "school default";
  const selectId = `ai-help-${id}`;

  return (
    <section className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <span className="rounded-lg bg-primary/10 p-2 text-primary">
        <GraduationCap className="h-4 w-4" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <label htmlFor={selectId} className="text-sm font-semibold">
          Study partner help
        </label>
        <p className="mt-0.5 text-sm text-muted-foreground">
          When a student asks the AI something that matches this work. Hints only explains and nudges without giving
          the answer.
        </p>
      </div>
      <select
        id={selectId}
        value={value ?? SCHOOL_DEFAULT_OPTION}
        disabled={setLevel.isPending}
        onChange={(event) => {
          const next = event.target.value === SCHOOL_DEFAULT_OPTION ? null : (event.target.value as AiHelpLevel);
          const previous = value;
          setValue(next);
          setLevel.mutate(next, { onError: () => setValue(previous) });
        }}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <option value={SCHOOL_DEFAULT_OPTION}>School default ({schoolDefault})</option>
        {HELP_LEVELS.map((level) => (
          <option key={level} value={level}>
            {HELP_LEVEL_LABEL[level]}
          </option>
        ))}
      </select>
    </section>
  );
}
