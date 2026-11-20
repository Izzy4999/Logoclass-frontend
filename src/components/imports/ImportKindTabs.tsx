import { cn } from "@/lib/utils";
import { IMPORT_KINDS } from "@/lib/imports";
import type { ImportKind } from "@/types/import";

interface ImportKindTabsProps {
  kinds: readonly ImportKind[];
  active: ImportKind;
  onChange: (kind: ImportKind) => void;
}

export const ImportKindTabs = ({ kinds, active, onChange }: ImportKindTabsProps) => (
  <div role="tablist" aria-label="What to import" className="inline-flex rounded-lg border border-input bg-card p-1">
    {kinds.map((kind) => (
      <button
        key={kind}
        type="button"
        role="tab"
        aria-selected={kind === active}
        onClick={() => onChange(kind)}
        className={cn(
          "h-8 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
          kind === active ? "bg-primary text-primary-foreground shadow-button" : "text-muted-foreground hover:bg-accent hover:text-foreground",
        )}
      >
        {IMPORT_KINDS[kind].label}
      </button>
    ))}
  </div>
);
