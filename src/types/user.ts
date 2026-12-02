import type { Role } from "./role";
import type { Tenant } from "./tenant";
import type { PlatformRole } from "./platform";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  /** Unique within the school; pupils sign in with it on their school's page. */
  admissionNumber?: string | null;
  isActive: boolean;
  isSuperAdmin: boolean;
  /** Set for Logoclass platform staff only. */
  platformRole?: PlatformRole | null;
  /** A parent account: belongs to no school; reaches children through confirmed guardian links. */
  isParent?: boolean;
  role: Pick<Role, "id" | "name" | "permissions"> | null;
  tenant: Tenant | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
  roleId: string;
  phone?: string;
  admissionNumber?: string;
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  roleId?: string;
  admissionNumber?: string;
}

/** Users list status filter; empty string means any status. */
export type UserStatusFilter = "" | "active" | "inactive";
