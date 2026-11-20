import { motion } from "framer-motion";

import { getInitials, cn } from "@/lib/utils";
import type { ParentChild } from "@/types/guardian";

interface ChildSwitcherProps {
  options: ParentChild[];
  selectedId: string;
  onSelect: (studentId: string) => void;
}

/** One card per child, each naming its own school, since children can be in different schools. */
export const ChildSwitcher = ({ options, selectedId, onSelect }: ChildSwitcherProps) => (
  <div role="tablist" aria-label="Your children" className="flex gap-3 overflow-x-auto pb-1">
    {options.map((child) => {
      const isSelected = child.studentId === selectedId;
      return (
        <button
          key={child.studentId}
          type="button"
          role="tab"
          aria-selected={isSelected}
          onClick={() => onSelect(child.studentId)}
          className={cn(
            "relative flex min-w-[15rem] items-center gap-3 rounded-xl border px-4 py-3 text-left transition",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 active:scale-[0.99]",
            isSelected ? "border-primary bg-white shadow-sm" : "border-slate-200 bg-slate-50/60 hover:bg-white",
          )}
        >
          {isSelected && (
            <motion.span
              layoutId="child-switcher-indicator"
              className="absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-primary"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          <span
            className={cn(
              "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold",
              isSelected ? "bg-primary text-white" : "bg-slate-200 text-slate-700",
            )}
          >
            {getInitials(child.firstName, child.lastName)}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold text-foreground">{child.firstName} {child.lastName}</span>
            <span className="block truncate text-xs text-muted-foreground">
              {child.school.name}
              {child.className && ` · ${child.className}`}
            </span>
          </span>
        </button>
      );
    })}
  </div>
);
