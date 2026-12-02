import { STANDING_LABEL, STANDING_STYLE } from "@/lib/academic-records";
import { cn } from "@/lib/utils";
import type { AcademicStanding } from "@/types/academic-records";

export const StandingBadge = ({ standing }: { standing: AcademicStanding }) => (
  <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", STANDING_STYLE[standing])}>
    {STANDING_LABEL[standing]}
  </span>
);
