export const SCHOOL_TABS = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "subscription", label: "Subscription and credits" },
  { id: "users", label: "Users" },
  { id: "activity", label: "Activity" },
  { id: "setup", label: "Setup" },
] as const;

export type SchoolTab = (typeof SCHOOL_TABS)[number]["id"];

export const isSchoolTab = (value: string | null): value is SchoolTab => SCHOOL_TABS.some((tab) => tab.id === value);
