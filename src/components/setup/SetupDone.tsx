import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

import type { QuickSetupResult } from "@/types/academic";

const LINES: [keyof QuickSetupResult, string][] = [
  ["levelsCreated", "levels"],
  ["classesCreated", "classes"],
  ["subjectsCreated", "subjects"],
  ["termsCreated", "terms"],
  ["gradeBandsCreated", "grade bands"],
  ["componentsCreated", "assessments"],
];

export const SetupDone = ({ result, nextAction }: { result: QuickSetupResult; nextAction: ReactNode }) => (
  <div className="flex flex-col items-center gap-4 py-10 text-center">
    <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
    <div>
      <p className="text-lg font-semibold text-foreground">The school is set up</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {LINES.map(([key, label]) => `${result[key]} ${label}`).join(" · ")} added. Anything already there was kept.
      </p>
    </div>
    <p className="max-w-md text-sm text-muted-foreground">
      Next, upload your staff, then students and their parents. Each template already lists the classes you just created.
    </p>
    {nextAction}
  </div>
);
