import { Link } from "react-router-dom";
import { Bell, Menu, Moon, Search, Sun } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useCurrentTerm } from "@/hooks/useCurrentTerm";
import { useTheme } from "@/hooks/useTheme";
import { NAV_COUNT_CAP } from "@/lib/navigation";
import { THEME } from "@/lib/theme";
import { formatDate, getInitials } from "@/lib/utils";
import { useUiStore } from "@/stores/uiStore";

const HEADER_DATE_FORMAT = "EEEE d MMMM";
const SHELL_ICON_BUTTON =
  "relative grid h-10 w-10 place-items-center rounded-lg text-ink-foreground hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foil/70";

export const Header = () => {
  const { user } = useAuth();
  const term = useCurrentTerm();
  const { theme, toggleTheme } = useTheme();
  const unreadNotifications = useUiStore((s) => s.unreadNotifications);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const setCommandOpen = useUiStore((s) => s.setCommandOpen);
  const ThemeIcon = theme === THEME.DARK ? Sun : Moon;
  const dateLine = [formatDate(new Date(), HEADER_DATE_FORMAT), term?.name].filter(Boolean).join(" · ");

  return (
    <header className="guilloche z-30 flex h-16 flex-shrink-0 items-center gap-2 px-3 text-ink-foreground sm:px-6 lg:px-8">
      <button type="button" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation" className={`${SHELL_ICON_BUTTON} lg:hidden`}>
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <p className="hidden truncate text-sm text-ink-muted sm:block">{dateLine}</p>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          aria-label="Search pages"
          aria-keyshortcuts="Meta+K Control+K"
          className="flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm text-ink-foreground hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foil/70 md:w-72 md:border md:border-white/15 md:bg-white/[0.06] md:px-3.5"
        >
          <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          <span className="hidden md:inline">Search pages…</span>
          <kbd className="ml-auto hidden rounded border border-white/20 px-1.5 text-[11px] font-medium text-ink-muted md:inline">⌘K</kbd>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === THEME.DARK ? "Switch to light theme" : "Switch to dark theme"}
          className={SHELL_ICON_BUTTON}
        >
          <ThemeIcon className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>

        <Link to="/notifications" aria-label={`Notifications, ${unreadNotifications} unread`} className={SHELL_ICON_BUTTON}>
          <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
          {unreadNotifications > 0 && (
            <span className="absolute right-1 top-1 min-w-[18px] rounded-full bg-destructive px-1 text-center text-[10px] font-semibold leading-[18px] tabular-nums text-destructive-foreground">
              {unreadNotifications > NAV_COUNT_CAP ? `${NAV_COUNT_CAP}+` : unreadNotifications}
            </span>
          )}
        </Link>

        <Link
          to="/profile"
          aria-label="Your profile"
          className="ml-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foil/70"
        >
          {user?.avatar ? (
            <img src={user.avatar} alt="" width={34} height={34} className="h-[34px] w-[34px] rounded-full object-cover shadow-[0_0_0_1px_hsl(var(--foil))]" />
          ) : (
            <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-paper text-xs font-semibold text-paper-ink shadow-[0_0_0_1px_hsl(var(--foil))]">
              {user ? getInitials(user.firstName, user.lastName) : "?"}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};
