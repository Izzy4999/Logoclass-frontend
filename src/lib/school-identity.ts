import { API_BASE_URL } from "@/lib/api-url";

/** Device convenience only: the slug of the last school chosen on the platform page. Never a token. */
export const LAST_SCHOOL_STORAGE_KEY = "logosclass-last-school";

export const SCHOOL_SEARCH_MIN_LENGTH = 3;
export const SCHOOL_SEARCH_MAX_LENGTH = 80;

export const SCHOOL_QUERY_KEYS = {
  current: ["schools", "current"] as const,
  bySlug: (slug: string) => ["schools", "slug", slug] as const,
  lookup: (query: string) => ["schools", "lookup", query] as const,
};

export const SIGN_IN_METHOD = {
  ADMISSION: "admission",
  EMAIL: "email",
} as const;
export type SignInMethod = (typeof SIGN_IN_METHOD)[keyof typeof SIGN_IN_METHOD];

/** Shown to admins; the API refuses these as school addresses (logo-backend src/schools/slug.ts). */
export const RESERVED_SLUGS = [
  "www", "api", "app", "admin", "super", "mail", "static", "assets", "cdn", "auth", "login", "status",
  "support", "help", "docs", "blog", "logoclass", "logosclass", "dev", "staging", "test", "demo", "portal",
  "dashboard", "account", "accounts", "billing", "pay", "payments", "register", "signup", "signin", "smtp",
  "ftp", "ns1", "ns2", "lookup", "current",
] as const;

/** Same rule as the API, after upper-casing: letters, digits and / . _ - (up to 32). */
export const ADMISSION_NUMBER_PATTERN = /^[A-Z0-9][A-Z0-9/._-]{0,31}$/;

export const BRAND_COLOUR_PATTERN = /^#[0-9a-f]{6}$/;
export const MIN_CONTRAST_WITH_WHITE = 4.5;

const channel = (hex: string): number => {
  const value = parseInt(hex, 16) / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

export const contrastWithWhite = (colour: string): number => {
  const luminance =
    0.2126 * channel(colour.slice(1, 3)) + 0.7152 * channel(colour.slice(3, 5)) + 0.0722 * channel(colour.slice(5, 7));
  return 1.05 / (luminance + 0.05);
};

/** Same rule as the server, applied again before a colour reaches a CSS variable. */
export const readableBrandColour = (colour: string | null | undefined): string | null =>
  colour && BRAND_COLOUR_PATTERN.test(colour) && contrastWithWhite(colour) >= MIN_CONTRAST_WITH_WHITE ? colour : null;

const API_ORIGIN = new URL(API_BASE_URL, window.location.origin).origin;
const API_PATH = new URL(API_BASE_URL, window.location.origin).pathname.replace(/\/+$/, "");

/** Where the API serves a school's logo, the same path its public lookups return. */
export const schoolLogoPath = (slug: string): string => `${API_PATH}/schools/${encodeURIComponent(slug)}/logo`;

/** The API answers with a path under its own origin; anything else is ignored. */
export const schoolLogoSrc = (logoUrl: string | null): string | null =>
  logoUrl?.startsWith("/api/") ? `${API_ORIGIN}${logoUrl}` : null;

const WHITE_CHANNELS = "0 0% 100%";

/** "#1d4ed8" → "224 76% 48%", the form the design tokens use inside hsl(). */
export const hexToHslChannels = (colour: string): string => {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(colour.slice(start, start + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  const delta = max - min;
  if (delta === 0) return `0 0% ${Math.round(lightness * 100)}%`;
  const saturation = delta / (1 - Math.abs(2 * lightness - 1));
  const hue =
    max === r ? ((g - b) / delta + (g < b ? 6 : 0)) * 60 : max === g ? ((b - r) / delta + 2) * 60 : ((r - g) / delta + 4) * 60;
  return `${Math.round(hue)} ${Math.round(saturation * 100)}% ${Math.round(lightness * 100)}%`;
};

/**
 * CSS variables that re-tint the sign-in surface with a school's colours. Only colours that pass the same
 * format and contrast check as the server are used; anything else keeps the platform colour.
 */
export const schoolThemeVars = (school: {
  primaryColor: string | null;
  secondaryColor: string | null;
}): Record<string, string> => {
  const primary = readableBrandColour(school.primaryColor);
  const secondary = readableBrandColour(school.secondaryColor);
  return {
    ...(primary && {
      "--primary": hexToHslChannels(primary),
      "--primary-foreground": WHITE_CHANNELS,
      "--ring": hexToHslChannels(primary),
    }),
    ...(secondary && { "--ink": hexToHslChannels(secondary) }),
  };
};

/** Display only: the host schools live under (the API's APP_BASE_URL host), e.g. "logoclass.com" or "localhost:5173". */
const APP_BASE_HOST = (import.meta.env.VITE_APP_BASE_HOST as string | undefined) ?? window.location.host;

export const schoolAddressOf = (slug: string): string => `${slug}.${APP_BASE_HOST}`;
