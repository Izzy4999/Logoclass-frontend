// Must match the key read by the pre-paint script in index.html.
export const THEME_STORAGE_KEY = "logosclass-theme" as const;
export const THEME = { LIGHT: "light", DARK: "dark" } as const;
export type Theme = (typeof THEME)[keyof typeof THEME];
export const DARK_CLASS = "dark" as const;
