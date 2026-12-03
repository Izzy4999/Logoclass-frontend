import type { LucideIcon } from "lucide-react";

import type { InstitutionType } from "@/types/academic";
import type { PlatformAction } from "@/types/platform";
import type { Permission } from "@/types/role";
import type { FeatureKey } from "@/types/tenant";

/** Live counts the shell can truthfully show beside a nav item. */
export type NavCountSource = "unreadMessages" | "unreadNotifications";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  permission?: Permission;
  /** Shown when the user holds any one of these. */
  anyPermission?: Permission[];
  alwaysShow?: boolean;
  /** Hidden when this feature is switched off for the school. */
  feature?: FeatureKey;
  /** Shown only to schools of these types; omitted means every type. */
  institutionTypes?: InstitutionType[];
  count?: NavCountSource;
  /** Platform staff only: shown when the signed-in platform role allows this. */
  platformAction?: PlatformAction;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface ResolvedNavItem extends NavItem {
  countValue: number;
}

export interface ResolvedNavGroup {
  title: string;
  items: ResolvedNavItem[];
}
