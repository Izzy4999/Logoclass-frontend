import apiClient from "./client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type {
  PlatformChange,
  PlatformOverview,
  SchoolActivityEntry,
  SchoolBillingRow,
  SchoolUserRow,
  StaffMember,
  UpdateStaffInput,
} from "@/types/platform";
import type { InviteStaffInput } from "@/schemas/platform";

interface ListParams {
  page?: number;
  limit?: number;
  search?: string;
}

/** Logoclass staff routes (`/platform`); every call is checked against the caller's platform role on the server. */
export const platformApi = {
  overview: () => apiClient.get<ApiResponse<PlatformOverview>>("/platform/overview"),
  schoolsBilling: () => apiClient.get<ApiResponse<SchoolBillingRow[]>>("/platform/schools-billing"),
  schoolUsers: (tenantId: string, params: ListParams) =>
    apiClient.get<PaginatedResponse<SchoolUserRow>>(`/platform/schools/${tenantId}/users`, { params }),
  schoolActivity: (tenantId: string, params: ListParams) =>
    apiClient.get<PaginatedResponse<SchoolActivityEntry>>(`/platform/schools/${tenantId}/activity`, { params }),
  changes: (params: ListParams & { tenantId?: string }) =>
    apiClient.get<PaginatedResponse<PlatformChange>>("/platform/audit", { params }),
  staff: () => apiClient.get<ApiResponse<StaffMember[]>>("/platform/staff"),
  inviteStaff: (input: InviteStaffInput) =>
    apiClient.post<ApiResponse<StaffMember>>("/platform/staff", input),
  updateStaff: (id: string, input: UpdateStaffInput) =>
    apiClient.patch<ApiResponse<StaffMember>>(`/platform/staff/${id}`, input),
};
