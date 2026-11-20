import { useQuery } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { invoicesApi } from "@/api/payments";
import { FEES_QUERY_KEY } from "@/lib/fees";

/** Whose receipt: staff read any in the school, a student their own, a parent their child's. */
export type ReceiptReader = { kind: "staff" } | { kind: "student" } | { kind: "parent"; studentId: string };

const fetchReceipt = (reader: ReceiptReader, id: string) => {
  if (reader.kind === "parent") return parentPortalApi.receipt(reader.studentId, id);
  return reader.kind === "staff" ? invoicesApi.receipt(id) : invoicesApi.myReceipt(id);
};

export const useReceipt = (reader: ReceiptReader, id: string) =>
  useQuery({
    queryKey: FEES_QUERY_KEY.receipt(id),
    queryFn: () => fetchReceipt(reader, id),
    select: (response) => response.data.data,
  });
