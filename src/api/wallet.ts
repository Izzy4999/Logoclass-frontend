import apiClient from "./client";
import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types/api";
import type { Wallet, Withdrawal, WithdrawalStatus } from "@/types/wallet";

/** The signed-in school's wallet and its withdrawal requests. */
export const walletApi = {
  get: () => apiClient.get<ApiResponse<Wallet>>("/wallet"),
  withdrawals: (params: PaginationParams) => apiClient.get<PaginatedResponse<Withdrawal>>("/wallet/withdrawals", { params }),
  requestWithdrawal: (amountMinor: number) => apiClient.post<ApiResponse<Withdrawal>>("/wallet/withdrawals", { amountMinor }),
};

/** Super-admin: every school's withdrawal requests. */
export const platformWithdrawalsApi = {
  list: (params: PaginationParams & { status?: WithdrawalStatus }) =>
    apiClient.get<PaginatedResponse<Withdrawal>>("/platform/withdrawals", { params }),
  schoolWallet: (tenantId: string) => apiClient.get<ApiResponse<Wallet>>(`/platform/schools/${tenantId}/wallet`),
  approve: (id: string) => apiClient.post<ApiResponse<Withdrawal>>(`/platform/withdrawals/${id}/approve`),
  reject: (id: string, reason: string) => apiClient.post<ApiResponse<Withdrawal>>(`/platform/withdrawals/${id}/reject`, { reason }),
};
