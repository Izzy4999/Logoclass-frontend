import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/** Empty reads as the pending mark: an unfilled dashed ring, waiting for its first record. */
export default function EmptyState({
  icon: Icon = Inbox,
  title = "Nothing here yet",
  description = "Records you add will be listed here.",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center px-6 py-12 text-center", className)}>
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-full border-[1.5px] border-dashed border-muted-foreground/50">
        <Icon className="h-6 w-6 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
