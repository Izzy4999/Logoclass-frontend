import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { useVerifyPayment } from "@/hooks/useVerifyPayment";
import { FEES_QUERY_KEY } from "@/lib/fees";
import { GUARDIAN_QUERY_KEY } from "@/lib/guardians";
import { formatMinor } from "@/lib/money";

interface PaymentReturnNoticeProps {
  /** The checkout_id Bachs sent the payer back with. */
  checkoutId: string;
  /** Set when a parent returns from paying for a child. */
  studentId?: string;
  onDismiss?: () => void;
}

/** After the provider's page: the server checks with the provider, and only its answer is shown. */
export const PaymentReturnNotice = ({ checkoutId, studentId, onDismiss }: PaymentReturnNoticeProps) => {
  const queryClient = useQueryClient();
  const { data: invoice, isLoading, isError } = useVerifyPayment(checkoutId, studentId);
  const payment = invoice?.payments.find((p) => p.reference === invoice.reference);
  const counted = payment?.status === "PAID";

  useEffect(() => {
    if (!invoice) return;
    void queryClient.invalidateQueries({ queryKey: studentId ? GUARDIAN_QUERY_KEY.fees(studentId) : FEES_QUERY_KEY.MINE });
  }, [invoice, queryClient, studentId]);

  return (
    <Panel className="flex items-center gap-4 px-5 py-4 sm:px-6" role="status">
      {isLoading ? (
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-hidden="true" />
      ) : (
        <StatusSeal state={counted ? "sealed" : "pending"} label={counted ? "Paid" : "Not confirmed"} />
      )}
      <div className="min-w-0 flex-1 text-sm">
        {isLoading && <p>Checking your payment with the provider…</p>}
        {isError && <p>We could not confirm this payment yet. If you were charged, it will show here once the provider tells us; your school can also confirm it.</p>}
        {invoice && counted && payment && (
          <p>
            <span className="font-semibold">{formatMinor(payment.amountMinor, payment.currency)} received.</span> Receipt #{payment.receipt?.number ?? 0} is issued; the balance on invoice #{invoice.number} is now {formatMinor(invoice.balanceMinor, invoice.currency)}.
          </p>
        )}
        {invoice && !counted && <p>The provider has not confirmed this payment. Nothing was counted; you can try again.</p>}
      </div>
      {onDismiss && (
        <Button variant="ghost" size="icon" aria-label="Dismiss" onClick={onDismiss}>
          <X />
        </Button>
      )}
    </Panel>
  );
};
