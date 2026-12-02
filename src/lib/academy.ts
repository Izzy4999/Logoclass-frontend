import type { DeliveryMode, UnlockRule } from "@/types/academy";

export const ACADEMY_ROUTE = {
  SETUP: "/academy/setup",
  MINE: "/my-programmes",
  PROGRAMME: "/my-programmes/:id",
  programme: (id: string) => `/my-programmes/${id}`,
  VERIFY: "/verify-certificate",
} as const;

export const ACADEMY_QUERY_KEY = {
  delivery: (unitId: string) => ["academy", "delivery", unitId] as const,
  enrolments: (unitId: string) => ["academy", "enrolments", unitId] as const,
  MINE: ["academy", "me"] as const,
  programme: (id: string) => ["academy", "me", id] as const,
  CERTIFICATES: ["academy", "me", "certificates"] as const,
  verify: (code: string) => ["certificates", "verify", code] as const,
};

export const DELIVERY_MODE_LABEL: Record<DeliveryMode, string> = {
  COHORT: "Cohort (fixed dates)",
  ROLLING: "Rolling intake",
  SELF_PACED: "Self-paced",
};

export const UNLOCK_RULE_LABEL: Record<UnlockRule, string> = {
  OPEN: "Open",
  SEQUENTIAL: "After the previous module",
  ON_DATE: "On a date",
  DAYS_AFTER_START: "Days after the learner starts",
  MIN_SCORE: "Score on the previous module",
};

export const DELIVERY_MODES = Object.keys(DELIVERY_MODE_LABEL) as DeliveryMode[];
export const UNLOCK_RULES = Object.keys(UNLOCK_RULE_LABEL) as UnlockRule[];
