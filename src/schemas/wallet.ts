import { z } from "zod";

import { majorToMinor } from "@/lib/money";
import { majorAmount } from "@/schemas/fees";

/** The server checks the balance again under a lock; this only saves a round trip for an obvious overdraw. */
export const withdrawalSchema = (availableMinor: number) =>
  z.object({
    amount: majorAmount.refine(
      (value) => (majorToMinor(value) ?? 0) <= availableMinor,
      "That is more than is available to withdraw",
    ),
  });

export type WithdrawalForm = z.infer<ReturnType<typeof withdrawalSchema>>;
