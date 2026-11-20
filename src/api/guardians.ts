import apiClient from "./client";
import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types/api";
import type { ReportCard } from "@/types/result";
import type {
  AcceptInviteInput,
  ChildAttendanceRow,
  ChildAttendanceSummary,
  ChildFee,
  Guardian,
  GuardianInput,
  GuardianInvitePreview,
  ParentChild,
} from "@/types/guardian";

export const guardiansApi = {
  list: (studentId: string) =>
    apiClient.get<ApiResponse<Guardian[]>>(`/students/${studentId}/guardians`),

  add: (studentId: string, input: GuardianInput) =>
    apiClient.post<ApiResponse<Guardian>>(`/students/${studentId}/guardians`, input),

  remove: (studentId: string, guardianId: string) =>
    apiClient.delete<ApiResponse<null>>(`/students/${studentId}/guardians/${guardianId}`),
};

/** The token goes in the body so it stays out of URLs the server logs. */
export const guardianInvitesApi = {
  preview: (token: string) =>
    apiClient.post<ApiResponse<GuardianInvitePreview>>("/guardian-invites/preview", { token }),

  accept: (input: AcceptInviteInput) =>
    apiClient.post<ApiResponse<{ email: string }>>("/guardian-invites/accept", input),
};

const child = (studentId: string): string => `/parent/children/${studentId}`;

export const parentPortalApi = {
  children: () => apiClient.get<ApiResponse<ParentChild[]>>("/parent/children"),

  attendance: (studentId: string, params: PaginationParams) =>
    apiClient.get<PaginatedResponse<ChildAttendanceRow>>(`${child(studentId)}/attendance`, { params }),

  attendanceSummary: (studentId: string) =>
    apiClient.get<ApiResponse<ChildAttendanceSummary>>(`${child(studentId)}/attendance/summary`),

  reportCards: (studentId: string) =>
    apiClient.get<ApiResponse<ReportCard[]>>(`${child(studentId)}/report-cards`),

  reportCardPdf: (studentId: string, reportId: string) =>
    apiClient.get<Blob>(`${child(studentId)}/report-cards/${reportId}/pdf`, { responseType: "blob" }),

  fees: (studentId: string) => apiClient.get<ApiResponse<ChildFee[]>>(`${child(studentId)}/fees`),
};
