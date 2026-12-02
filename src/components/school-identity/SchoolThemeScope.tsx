import type { CSSProperties, ReactNode } from "react";

import { schoolThemeVars } from "@/lib/school-identity";
import { cn } from "@/lib/utils";

interface SchoolThemeScopeProps {
  colours: { primaryColor: string | null; secondaryColor: string | null } | null;
  className?: string;
  children: ReactNode;
}

/** Re-tints buttons, focus rings and the ink panel inside it with a school's checked colours. */
export const SchoolThemeScope = ({ colours, className, children }: SchoolThemeScopeProps) => (
  // Custom properties are the one runtime value that cannot be a class; they hold only validated colours.
  <div className={cn("contents", className)} style={(colours ? schoolThemeVars(colours) : {}) as CSSProperties}>
    {children}
  </div>
);
