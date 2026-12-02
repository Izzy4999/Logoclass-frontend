import type { InstitutionType } from "@/types/academic";
import type { User } from "./user";

export interface LoginResponse {
  accessToken: string;
  mustChangePassword: boolean;
  user: User;
}

export interface JwtPayload {
  userId: string;
  tenantId: string | null;
  roleId: string | null;
  isSuperAdmin: boolean;
}

export interface LoginDto {
  email: string;
  password: string;
  /** Slug of the school whose sign-in page this is; staff and pupils must belong to it. */
  school?: string;
}

export interface RegisterDto {
  schoolName: string;
  schoolAddress?: string;
  schoolWebsite?: string;
  institutionType: InstitutionType;
  planId: string;
  adminFirstName: string;
  adminLastName: string;
  adminEmail: string;
  adminPhone?: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  token: string;
  newPassword: string;
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
}
