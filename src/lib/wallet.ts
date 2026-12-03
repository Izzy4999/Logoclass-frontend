import type { WithdrawalStatus } from "@/types/wallet";

export const WALLET_ROUTE = "/wallet";
export const WITHDRAWAL_PAGE_SIZE = 20;

export const WALLET_QUERY_KEY = {
  MINE: ["wallet"] as const,
  withdrawals: (page: number) => ["wallet", "withdrawals", page] as const,
  WITHDRAWALS: ["wallet", "withdrawals"] as const,
  school: (tenantId: string) => ["wallet", "school", tenantId] as const,
  platform: (status: WithdrawalStatus | null, page: number) => ["platform-withdrawals", status ?? "all", page] as const,
  PLATFORM: ["platform-withdrawals"] as const,
};

export const WITHDRAWAL_STATUS_LABEL: Record<WithdrawalStatus, string> = {
  REQUESTED: "Awaiting approval",
  PROCESSING: "On its way",
  PAID: "Paid",
  FAILED: "Failed",
  REJECTED: "Rejected",
};

export const WITHDRAWAL_STATUS_TONE: Record<WithdrawalStatus, "neutral" | "ink" | "success" | "warning" | "danger"> = {
  REQUESTED: "warning",
  PROCESSING: "ink",
  PAID: "success",
  FAILED: "danger",
  REJECTED: "neutral",
};

/** The filters the super-admin queue offers; null shows every withdrawal. */
export const WITHDRAWAL_FILTERS: readonly (WithdrawalStatus | null)[] = ["REQUESTED", "PROCESSING", "FAILED", null];
