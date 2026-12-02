import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import { useNavGroups } from "@/hooks/useNavGroups";
import { NAV_COUNT_CAP } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  collapsed?: boolean;
  /** Distinguishes the desktop rail from the drawer so the sliding marker never jumps between them. */
  layoutScope: string;
  onNavigate?: () => void;
}

const ACTIVE_TRANSITION = { type: "spring", stiffness: 520, damping: 42, mass: 0.6 } as const;

export const SidebarNav = ({ collapsed = false, layoutScope, onNavigate }: SidebarNavProps) => {
  const groups = useNavGroups();

  return (
    <nav aria-label="Main" className="flex-1 overflow-y-auto overscroll-contain px-3 pb-4 [scrollbar-color:hsl(0_0%_100%/0.15)_transparent]">
      {groups.map((group, index) => (
        <div key={group.title} className={cn(index > 0 && "mt-5")}>
          {collapsed ? (
            index > 0 && <div aria-hidden="true" className="mx-3 mb-3 h-px bg-white/10" />
          ) : (
            <h2 className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">{group.title}</h2>
          )}
          <ul className="space-y-0.5">
            {group.items.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    cn(
                      "group relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium outline-none",
                      "transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-foil/70",
                      isActive ? "text-white" : "text-ink-foreground hover:bg-white/[0.06] hover:text-white",
                      collapsed && "justify-center px-0",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId={`nav-active-${layoutScope}`}
                          transition={ACTIVE_TRANSITION}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-lg bg-white/10 shadow-[inset_0_0_0_1px_hsl(0_0%_100%/0.12)]"
                        >
                          <span className="absolute inset-y-2 left-0 w-px rounded-full bg-foil" />
                        </motion.span>
                      )}
                      <item.icon className="relative h-[18px] w-[18px] flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      {!collapsed && <span className="relative truncate">{item.label}</span>}
                      {item.countValue > 0 && (
                        <span
                          className={cn(
                            "relative rounded-full bg-destructive font-semibold tabular-nums text-destructive-foreground",
                            collapsed ? "absolute right-2 top-2 h-2 w-2 p-0" : "ml-auto px-1.5 text-xs leading-5",
                          )}
                        >
                          {!collapsed && (item.countValue > NAV_COUNT_CAP ? `${NAV_COUNT_CAP}+` : item.countValue)}
                          <span className="sr-only">unread</span>
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
};
