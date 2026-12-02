import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { PaymentReturnNotice } from "@/components/fees/PaymentReturnNotice";
import EmptyState from "@/components/shared/EmptyState";
import { FEES_ROUTE, PROVIDER_REFERENCE_PARAMS } from "@/lib/fees";

/** Where the provider sends a student back after paying. */
const PaymentCallback = () => {
  const [params] = useSearchParams();
  const reference = PROVIDER_REFERENCE_PARAMS.map((key) => params.get(key)).find(Boolean) ?? null;

  return (
    <div className="mx-auto max-w-xl space-y-4 py-6">
      {reference ? (
        <PaymentReturnNotice reference={reference} />
      ) : (
        <EmptyState title="No payment to check" description="This page opens when the payment provider sends you back after paying." />
      )}
      <Link to={FEES_ROUTE.MINE} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to my fees
      </Link>
    </div>
  );
};

export default PaymentCallback;
