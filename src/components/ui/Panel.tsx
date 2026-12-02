import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** White surface with the certificate depth: hairline ring plus a soft long shadow. */
export const Panel = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("rounded-panel bg-card text-card-foreground shadow-panel", className)} {...props} />
);

interface PanelHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export const PanelHeader = ({ title, description, action, className }: PanelHeaderProps) => (
  <div className={cn("flex items-start gap-4 px-5 pt-5 sm:px-6", className)}>
    <div className="min-w-0">
      <h2 className="font-display text-lg font-semibold leading-snug">{title}</h2>
      {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
    </div>
    {action && <div className="ml-auto flex-shrink-0">{action}</div>}
  </div>
);
