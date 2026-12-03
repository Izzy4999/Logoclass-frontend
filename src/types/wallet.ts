export type WithdrawalStatus = "REQUESTED" | "PROCESSING" | "PAID" | "FAILED" | "REJECTED";

/** A school's share of online fee payments, held by Logoclass until withdrawn. All amounts in minor units. */
export interface Wallet {
  currency: string;
  earnedMinor: number;
  pendingWithdrawalMinor: number;
  paidOutMinor: number;
  availableMinor: number;
}

export interface Withdrawal {
  id: string;
  tenantId: string;
  school: { id: string; name: string };
  amountMinor: number;
  currency: string;
  status: WithdrawalStatus;
  requestedBy: { id: string; firstName: string; lastName: string };
  reviewedAt: string | null;
  rejectReason: string | null;
  failureReason: string | null;
  paidAt: string | null;
  createdAt: string;
}
