import { Wallet } from "lucide-react";

import { PaymentReturnNotice } from "@/components/fees/PaymentReturnNotice";
import { StudentInvoiceCard } from "@/components/fees/StudentInvoiceCard";
import { ChildReceipt } from "@/components/parent/ChildReceipt";
import EmptyState from "@/components/shared/EmptyState";
import Modal from "@/components/shared/Modal";
import { Skeleton } from "@/components/ui/Skeleton";
import { useChildFees } from "@/hooks/useChildFees";
import { usePortalFeeParams } from "@/hooks/usePortalFeeParams";

interface ChildFeesPanelProps {
  studentId: string;
}

export const ChildFeesPanel = ({ studentId }: ChildFeesPanelProps) => {
  const { data: invoices, isLoading, isError } = useChildFees(studentId);
  const { checkoutId, receiptId, receiptHref, closeReceipt, clearCheckout } = usePortalFeeParams();

  return (
    <div className="space-y-5">
      {checkoutId && <PaymentReturnNotice checkoutId={checkoutId} studentId={studentId} onDismiss={clearCheckout} />}
      {isLoading && <Skeleton className="h-60 w-full" />}
      {isError && <p className="text-sm text-destructive">Fees could not be loaded. Please try again.</p>}
      {invoices && invoices.length === 0 && (
        <EmptyState icon={Wallet} title="No invoices" description="Invoices the school issues for this child appear here, with a receipt for every payment." />
      )}
      {invoices?.map((invoice) => (
        <StudentInvoiceCard key={invoice.id} invoice={invoice} studentId={studentId} receiptHref={receiptHref} />
      ))}
      <Modal open={!!receiptId} onClose={closeReceipt} title="Receipt" size="lg">
        {receiptId && <ChildReceipt studentId={studentId} receiptId={receiptId} />}
      </Modal>
    </div>
  );
};
