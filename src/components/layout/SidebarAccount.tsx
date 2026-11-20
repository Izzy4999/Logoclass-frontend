import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { getInitials, cn } from "@/lib/utils";

interface SidebarAccountProps {
  collapsed?: boolean;
}

export const SidebarAccount = ({ collapsed = false }: SidebarAccountProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = (): void => {
    logout();
    navigate("/login");
  };

  return (
    <div className={cn("flex items-center gap-3 border-t border-white/10 p-3", collapsed && "flex-col")}>
      {user && (
        <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-white/10 text-xs font-semibold text-white shadow-[inset_0_0_0_1px_hsl(var(--foil)/0.6)]">
          {getInitials(user.firstName, user.lastName)}
        </span>
      )}
      {!collapsed && user && (
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white">
            {user.firstName} {user.lastName}
          </p>
          <p className="truncate text-xs text-ink-muted">{user.role?.name ?? (user.isParent ? "Parent" : "Platform admin")}</p>
        </div>
      )}
      <button
        type="button"
        onClick={handleSignOut}
        aria-label="Sign out"
        title="Sign out"
        className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg text-ink-foreground hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foil/70"
      >
        <LogOut className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
};
