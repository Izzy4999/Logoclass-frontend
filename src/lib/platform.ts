import type { BillingStatus, PlatformAction, PlatformRole } from "@/types/platform";

export const PLATFORM_ROUTE = {
  OVERVIEW: "/super/dashboard",
  SCHOOLS: "/super/tenants",
  SUBSCRIPTIONS: "/super/subscriptions",
  COLLECTIONS: "/super/collections",
  USERS: "/super/users",
  ANALYTICS: "/super/analytics",
  TEAM: "/super/team",
} as const;

export const schoolRoute = (tenantId: string): string => `${PLATFORM_ROUTE.SCHOOLS}/${tenantId}`;

export const PLATFORM_ROLES: PlatformRole[] = ["OWNER", "OPERATIONS", "BILLING", "SUPPORT"];

export const PLATFORM_ROLE_LABELS: Record<PlatformRole, string> = {
  OWNER: "Owner",
  OPERATIONS: "Operations",
  BILLING: "Billing",
  SUPPORT: "Support",
};

export const PLATFORM_ROLE_DESCRIPTIONS: Record<PlatformRole, string> = {
  OWNER: "Everything, including the team",
  OPERATIONS: "Approve, suspend and edit schools; feature switches",
  BILLING: "Plans, subscriptions, invoices and fee collection",
  SUPPORT: "Read-only across schools",
};

/** Mirrors the server's PLATFORM_ROLE_ACTIONS; the server still refuses anything the role lacks. */
const ROLE_ACTIONS: Record<PlatformRole, PlatformAction[]> = {
  OWNER: ["READ", "MANAGE_SCHOOLS", "MANAGE_BILLING", "MANAGE_STAFF"],
  OPERATIONS: ["READ", "MANAGE_SCHOOLS"],
  BILLING: ["READ", "MANAGE_BILLING"],
  SUPPORT: ["READ"],
};

export const platformRoleCan = (role: PlatformRole | null | undefined, action: PlatformAction): boolean =>
  !!role && ROLE_ACTIONS[role].includes(action);

/** Who to ask, shown next to an action the signed-in role cannot take. */
export const ACTION_NEEDS: Record<PlatformAction, string> = {
  READ: "Any platform role",
  MANAGE_SCHOOLS: "Needs Operations or Owner",
  MANAGE_BILLING: "Needs Billing or Owner",
  MANAGE_STAFF: "Owner only",
};

export const BILLING_STATUS_LABELS: Record<BillingStatus, string> = {
  NONE: "No plan",
  TRIALING: "Trial",
  ACTIVE: "Paid up",
  PAST_DUE: "In grace",
  READ_ONLY: "Read-only",
  SUSPENDED: "Suspended",
};

export const BILLING_STATUS_TONES: Record<BillingStatus, "neutral" | "success" | "warning" | "danger"> = {
  NONE: "neutral",
  TRIALING: "neutral",
  ACTIVE: "success",
  PAST_DUE: "warning",
  READ_ONLY: "danger",
  SUSPENDED: "danger",
};

export const PLATFORM_QUERY_KEY = {
  OVERVIEW: ["platform", "overview"],
  SCHOOLS_BILLING: ["platform", "schools-billing"],
  STAFF: ["platform", "staff"],
  schoolUsers: (tenantId: string, search: string) => ["platform", "school-users", tenantId, search],
  schoolActivity: (tenantId: string) => ["platform", "school-activity", tenantId],
  changes: (tenantId?: string) => ["platform", "changes", tenantId ?? "all"],
} as const;

/** Overview figures change slowly; a minute avoids refetching on every visit. */
export const PLATFORM_STALE_MS = 60_000;
export const PLATFORM_LIST_LIMIT = 50;
