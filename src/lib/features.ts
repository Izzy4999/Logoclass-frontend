import type { AxiosError } from "axios";

import { toast, useToastStore } from "@/lib/toast";
import type { ApiError } from "@/types/api";
import type { FeatureKey, TenantFeature } from "@/types/tenant";
import type { User } from "@/types/user";

export const FEATURE = {
  PAYMENTS: "PAYMENTS",
  MESSAGING: "MESSAGING",
  NOTIFICATIONS: "NOTIFICATIONS",
  AI_TOOLS: "AI_TOOLS",
  LIVE_CLASSES: "LIVE_CLASSES",
  QUIZZES: "QUIZZES",
  ATTENDANCE_CLASS: "ATTENDANCE_CLASS",
  ATTENDANCE_DAILY: "ATTENDANCE_DAILY",
  RESULTS: "RESULTS",
  PARENT_PORTAL: "PARENT_PORTAL",
  FEE_INVOICING: "FEE_INVOICING",
  BULK_IMPORT: "BULK_IMPORT",
  EXAM_MONITORING: "EXAM_MONITORING",
  CLASS_RECORDING: "CLASS_RECORDING",
  AI_STUDY_PACK: "AI_STUDY_PACK",
  AI_STUDY_PARTNER: "AI_STUDY_PARTNER",
  PARENT_ALERTS: "PARENT_ALERTS",
  COURSE_REGISTRATION: "COURSE_REGISTRATION",
  GPA_TRANSCRIPTS: "GPA_TRANSCRIPTS",
  ACADEMY_DELIVERY: "ACADEMY_DELIVERY",
} as const;

/** The API's error code when a route belongs to a feature the school has switched off. */
export const FEATURE_DISABLED_ERROR = "FEATURE_DISABLED";

export const FEATURE_LABELS: Record<FeatureKey, string> = {
  PAYMENTS: "Fees and online payments",
  MESSAGING: "Messaging",
  NOTIFICATIONS: "Notifications",
  AI_TOOLS: "AI teacher tools",
  LIVE_CLASSES: "Live classes",
  QUIZZES: "Quizzes",
  ATTENDANCE_CLASS: "Class attendance",
  ATTENDANCE_DAILY: "Daily attendance",
  RESULTS: "Results and report cards",
  PARENT_PORTAL: "Parent portal",
  FEE_INVOICING: "Fee invoices and receipts",
  BULK_IMPORT: "Bulk import",
  EXAM_MONITORING: "Home-exam monitoring",
  CLASS_RECORDING: "Class recording",
  AI_STUDY_PACK: "AI study pack",
  AI_STUDY_PARTNER: "AI study partner",
  PARENT_ALERTS: "SMS and WhatsApp parent alerts",
  COURSE_REGISTRATION: "Course registration",
  GPA_TRANSCRIPTS: "GPA and transcripts",
  ACADEMY_DELIVERY: "Academy delivery",
};

export const FEATURE_GROUPS: { title: string; features: FeatureKey[] }[] = [
  {
    title: "Teaching",
    features: [FEATURE.LIVE_CLASSES, FEATURE.QUIZZES, FEATURE.EXAM_MONITORING, FEATURE.CLASS_RECORDING],
  },
  {
    title: "Records",
    features: [FEATURE.ATTENDANCE_CLASS, FEATURE.ATTENDANCE_DAILY, FEATURE.RESULTS, FEATURE.BULK_IMPORT],
  },
  {
    title: "Communication",
    features: [FEATURE.MESSAGING, FEATURE.NOTIFICATIONS, FEATURE.PARENT_PORTAL, FEATURE.PARENT_ALERTS],
  },
  { title: "Money", features: [FEATURE.PAYMENTS, FEATURE.FEE_INVOICING] },
  {
    title: "AI companion",
    features: [FEATURE.AI_STUDY_PACK, FEATURE.AI_STUDY_PARTNER, FEATURE.AI_TOOLS],
  },
  {
    title: "Tertiary and academy",
    features: [FEATURE.COURSE_REGISTRATION, FEATURE.GPA_TRANSCRIPTS, FEATURE.ACADEMY_DELIVERY],
  },
];

export const isFeatureOn = (features: TenantFeature[], feature: FeatureKey): boolean =>
  features.some((f) => f.feature === feature && f.enabled);

/** Super-admins see everything; the API enforces the same rule, so this only decides what to show. */
export const userHasFeature = (user: User | null, feature: FeatureKey): boolean =>
  Boolean(user?.isSuperAdmin) || isFeatureOn(user?.tenant?.features ?? [], feature);

export const isFeatureDisabledError = (error: AxiosError): boolean =>
  (error.response?.data as ApiError | undefined)?.error === FEATURE_DISABLED_ERROR;

const FEATURE_DISABLED_TITLE = "This feature is switched off for your school";

/** One toast however many refused requests a screen fires at once. */
export const notifyFeatureDisabled = (): void => {
  const alreadyShown = useToastStore.getState().toasts.some((t) => t.title === FEATURE_DISABLED_TITLE);
  if (!alreadyShown) toast.error(FEATURE_DISABLED_TITLE, "Contact Logoclass support if you need it.");
};
