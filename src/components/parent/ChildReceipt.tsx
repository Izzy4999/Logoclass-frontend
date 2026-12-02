import { ReceiptDocument } from "@/components/fees/ReceiptDocument";
import { Skeleton } from "@/components/ui/Skeleton";
import { useReceipt } from "@/hooks/useReceipt";

export const ChildReceipt = ({ studentId, receiptId }: { studentId: string; receiptId: string }) => {
  const { data: receipt, isLoading, isError } = useReceipt({ kind: "parent", studentId }, receiptId);
  if (isLoading) return <Skeleton className="h-80 w-full" />;
  if (isError || !receipt) return <p className="text-sm text-destructive">This receipt could not be loaded.</p>;
  return <ReceiptDocument receipt={receipt} />;
};
