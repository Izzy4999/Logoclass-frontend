import { useState } from "react";

import { DARK_CLASS, THEME, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

const readTheme = (): Theme =>
  document.documentElement.classList.contains(DARK_CLASS) ? THEME.DARK : THEME.LIGHT;

/** Light/dark switch; index.html applies the saved choice before first paint. */
export const useTheme = (): { theme: Theme; toggleTheme: () => void } => {
  const [theme, setTheme] = useState<Theme>(readTheme);

  const toggleTheme = (): void => {
    const next = theme === THEME.DARK ? THEME.LIGHT : THEME.DARK;
    document.documentElement.classList.toggle(DARK_CLASS, next === THEME.DARK);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (error) {
      // Private mode can block storage; the theme still applies for this visit.
      console.warn("Theme preference not saved", error);
    }
    setTheme(next);
  };

  return { theme, toggleTheme };
};
