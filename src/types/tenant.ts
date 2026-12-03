import type { FEATURE } from "@/lib/features";
import type { InstitutionType, SchoolLabels } from "@/types/academic";

export type TenantStatus = "PENDING" | "ACTIVE" | "SUSPENDED" | "DISABLED";

export type FeatureKey = (typeof FEATURE)[keyof typeof FEATURE];

export interface TenantFeature {
  feature: FeatureKey;
  enabled: boolean;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  /** Six characters pupils type on the shared sign-in page; absent from the login payload. */
  code?: string;
  logo: string | null;
  brandPrimaryColor?: string | null;
  brandSecondaryColor?: string | null;
  address: string | null;
  website: string | null;
  timezone: string;
  language: string;
  status: TenantStatus;
  /** Present on /tenants/me; the login payload leaves it out. */
  institutionType?: InstitutionType;
  labels?: SchoolLabels;
  features?: TenantFeature[];
  /** When the school confirmed it holds consent to record classes; null means classes are not recorded. */
  recordingConsentAt?: string | null;
  /** Show every menu and field, not only those that fit the institution type. */
  showAllFeatures?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateTenantDto {
  name?: string;
  logo?: string;
  address?: string;
  website?: string;
  timezone?: string;
  language?: string;
  labels?: SchoolLabels;
  brandPrimaryColor?: string | null;
  brandSecondaryColor?: string | null;
  recordingConsent?: boolean;
  showAllFeatures?: boolean;
}

export interface MonthlyGrowthPoint {
  month: string;
  registrations: number;
  total: number;
}

export interface PlatformStats {
  totalSchools: number;
  statusCounts: Record<TenantStatus, number>;
  totalUsers: number;
  newThisMonth: number;
  growthRate: number;
  trend: MonthlyGrowthPoint[];
}
