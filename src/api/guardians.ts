import apiClient from "./client";
import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types/api";
import type { Checkout, Invoice, Receipt, VerifiedInvoice } from "@/types/payment";
import type { ReportCard } from "@/types/result";
import type {
  AcceptInviteInput,
  ChildAttendanceRow,
  ChildAttendanceSummary,
  Guardian,
  GuardianInput,
  GuardianInvitePreview,
  ParentAlert,
  ParentAlertChannel,
  ParentAlertStatus,
  ParentChild,
} from "@/types/guardian";

export const guardiansApi = {
  list: (studentId: string) =>
    apiClient.get<ApiResponse<Guardian[]>>(`/students/${studentId}/guardians`),

  add: (studentId: string, input: GuardianInput) =>
    apiClient.post<ApiResponse<Guardian>>(`/students/${studentId}/guardians`, input),

  remove: (studentId: string, guardianId: string) =>
    apiClient.delete<ApiResponse<null>>(`/students/${studentId}/guardians/${guardianId}`),

  setAlertChannel: (studentId: string, guardianId: string, channel: ParentAlertChannel) =>
    apiClient.put<ApiResponse<{ channel: ParentAlertChannel }>>(
      `/students/${studentId}/guardians/${guardianId}/alert-channel`,
      { channel },
    ),
};

export const parentAlertsApi = {
  list: (params: PaginationParams & { status?: ParentAlertStatus }) =>
    apiClient.get<PaginatedResponse<ParentAlert>>("/parent-alerts", { params }),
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

  fees: (studentId: string) => apiClient.get<ApiResponse<Invoice[]>>(`${child(studentId)}/fees`),

  receipt: (studentId: string, receiptId: string) =>
    apiClient.get<ApiResponse<Receipt>>(`${child(studentId)}/receipts/${receiptId}`),

  pay: (studentId: string, invoiceId: string, input: { callbackUrl: string; amountMinor?: number }) =>
    apiClient.post<ApiResponse<Checkout>>(`${child(studentId)}/invoices/${invoiceId}/pay`, input),

  setAlertChannel: (studentId: string, channel: ParentAlertChannel) =>
    apiClient.put<ApiResponse<{ channel: ParentAlertChannel }>>(`${child(studentId)}/alert-channel`, { channel }),

  verifyPayment: (studentId: string, checkoutId: string) =>
    apiClient.post<ApiResponse<VerifiedInvoice>>(`${child(studentId)}/payments/verify/${encodeURIComponent(checkoutId)}`),
};
