import { PORTAL_TABS } from "@/lib/guardians";
import { cn } from "@/lib/utils";
import type { PortalTab } from "@/types/guardian";

interface PortalTabsProps {
  active: PortalTab;
  hidden: PortalTab[];
  onSelect: (tab: PortalTab) => void;
}

export const PortalTabs = ({ active, hidden, onSelect }: PortalTabsProps) => (
  <nav aria-label="Child sections" className="flex gap-6 border-b border-slate-200">
    {PORTAL_TABS.filter((tab) => !hidden.includes(tab.key)).map((tab) => (
      <button
        key={tab.key}
        type="button"
        aria-current={tab.key === active ? "page" : undefined}
        onClick={() => onSelect(tab.key)}
        className={cn(
          "-mb-px border-b-2 px-1 pb-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
          tab.key === active ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
        )}
      >
        {tab.label}
      </button>
    ))}
  </nav>
);
