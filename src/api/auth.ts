import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type { LoginDto, LoginResponse, RegisterDto, ForgotPasswordDto, ResetPasswordDto, ChangePasswordDto } from "@/types/auth";
import type { User } from "@/types/user";
import type { AdmissionLoginDto } from "@/types/school";
import type { RegisterSchoolValues } from "@/schemas/register-school";

export const authApi = {
  login: (dto: LoginDto) =>
    apiClient.post<ApiResponse<LoginResponse>>("/auth/login", dto),

  loginWithAdmissionNumber: (dto: AdmissionLoginDto) =>
    apiClient.post<ApiResponse<LoginResponse>>("/auth/login/admission-number", dto),

  register: (dto: RegisterDto) =>
    apiClient.post<ApiResponse<{ message: string }>>("/auth/register", dto),

  /** Super admin only: the school is ACTIVE at once and its admin's credentials are emailed. */
  createSchool: (dto: RegisterSchoolValues) =>
    apiClient.post<ApiResponse<{ tenantId: string }>>("/auth/schools", dto),

  refresh: () =>
    apiClient.post<ApiResponse<{ accessToken: string }>>("/auth/refresh"),

  logout: () =>
    apiClient.post<ApiResponse<{ message: string }>>("/auth/logout"),

  forgotPassword: (dto: ForgotPasswordDto) =>
    apiClient.post<ApiResponse<{ message: string }>>("/auth/forgot-password", dto),

  resetPassword: (dto: ResetPasswordDto) =>
    apiClient.post<ApiResponse<{ message: string }>>("/auth/reset-password", dto),

  getMe: () => apiClient.get<ApiResponse<User>>("/auth/me"),

  changePassword: (dto: ChangePasswordDto) =>
    apiClient.patch<ApiResponse<{ message: string }>>("/users/me/password", dto),

  /** Forced first-login change: revokes other sign-ins but returns a fresh session for this device. */
  changePasswordAndStay: (dto: ChangePasswordDto) =>
    apiClient.post<ApiResponse<LoginResponse>>("/auth/change-password", dto),
};
