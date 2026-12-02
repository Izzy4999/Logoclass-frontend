import type { TenantStatus } from "./tenant";

export type PlatformRole = "OWNER" | "OPERATIONS" | "BILLING" | "SUPPORT";
export type PlatformAction = "READ" | "MANAGE_SCHOOLS" | "MANAGE_BILLING" | "MANAGE_STAFF";

export type BillingStatus = "NONE" | "TRIALING" | "ACTIVE" | "PAST_DUE" | "READ_ONLY" | "SUSPENDED";

export interface BillingState {
  status: BillingStatus;
  trialEndsAt: string | null;
  overdueSince: string | null;
  readOnlyFrom: string | null;
}

export interface SchoolBillingRow {
  tenantId: string;
  name: string;
  slug: string;
  schoolStatus: TenantStatus;
  plan: string | null;
  state: BillingState;
  collectionMode: "PLATFORM" | "OWN_KEYS";
  feesCollectedMinor: number;
}

export interface PlatformOverview {
  attention: {
    pendingApprovals: { id: string; name: string; createdAt: string }[];
    billing: SchoolBillingRow[];
    failedPayments: { tenantId: string; name: string; count: number; lastAt: string }[];
  };
  money: {
    windowDays: number;
    subscriptionRevenueMinor: number;
    feesCollectedMinor: number;
    platformFeeMinor: number;
    collectionPercent: number;
    trialsEnding: { tenantId: string; name: string; trialEndsAt: string }[];
  };
  usage: {
    windowDays: number;
    schools: number;
    activeSchools: number;
    activeUsers: number;
    aiCreditsUsed: number;
    newSchoolsByMonth: { month: string; count: number }[];
  };
}

export interface StaffMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  platformRole: PlatformRole;
  isActive: boolean;
  createdAt: string;
}

export interface PlatformActor {
  id: string;
  firstName: string;
  lastName: string;
}

export interface SchoolUserRow {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  admissionNumber: string | null;
  isActive: boolean;
  createdAt: string;
  role: { id: string; name: string } | null;
}

export interface SchoolActivityEntry {
  id: string;
  entity: string;
  entityId: string;
  action: string;
  createdAt: string;
  actor: PlatformActor;
}

export interface PlatformChange {
  id: string;
  action: string;
  tenantId: string | null;
  createdAt: string;
  actor: PlatformActor | null;
}

export interface UpdateStaffInput {
  platformRole?: PlatformRole;
  isActive?: boolean;
}
