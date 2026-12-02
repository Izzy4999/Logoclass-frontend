import type { KeyboardEvent } from "react";

import { SCHOOL_TABS, type SchoolTab } from "@/lib/school-tabs";
import { cn } from "@/lib/utils";

interface SchoolTabsProps {
  active: SchoolTab;
  onChange: (tab: SchoolTab) => void;
}

/** ARIA tabs with arrow-key movement; the active tab lives in the URL so links can open a tab directly. */
export const SchoolTabs = ({ active, onChange }: SchoolTabsProps) => {
  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = SCHOOL_TABS[(index + step + SCHOOL_TABS.length) % SCHOOL_TABS.length];
    onChange(next.id);
    document.getElementById(`school-tab-${next.id}`)?.focus();
  };

  return (
    <div role="tablist" aria-label="School sections" className="-mx-5 flex gap-1 overflow-x-auto border-b border-border px-4 sm:-mx-6 sm:px-5">
      {SCHOOL_TABS.map((tab, index) => (
        <button
          key={tab.id}
          id={`school-tab-${tab.id}`}
          role="tab"
          type="button"
          aria-selected={active === tab.id}
          aria-controls="school-tab-panel"
          tabIndex={active === tab.id ? 0 : -1}
          onClick={() => onChange(tab.id)}
          onKeyDown={(event) => move(event, index)}
          className={cn(
            "relative whitespace-nowrap px-3 py-3 text-sm font-medium transition-colors",
            active === tab.id
              ? "text-foreground after:absolute after:inset-x-2.5 after:-bottom-px after:h-0.5 after:rounded after:bg-primary"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};
