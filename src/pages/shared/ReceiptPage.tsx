import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { ReceiptDocument } from "@/components/fees/ReceiptDocument";
import { Skeleton } from "@/components/ui/Skeleton";
import { usePermissions } from "@/hooks/usePermissions";
import { useReceipt } from "@/hooks/useReceipt";
import { FEES_ROUTE } from "@/lib/fees";

/** Staff open any receipt in the school; a student only their own. */
const ReceiptPage = () => {
  const { id = "" } = useParams();
  const { can } = usePermissions();
  const staff = can("MANAGE_PAYMENTS");
  const { data: receipt, isLoading, isError } = useReceipt(staff ? { kind: "staff" } : { kind: "student" }, id);

  return (
    <div className="space-y-4">
      <Link to={staff ? FEES_ROUTE.INVOICES : FEES_ROUTE.MINE} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground print:hidden">
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>
      {isLoading && <Skeleton className="mx-auto h-96 max-w-xl" />}
      {isError && <p className="text-sm text-destructive">This receipt could not be loaded.</p>}
      {receipt && <ReceiptDocument receipt={receipt} />}
    </div>
  );
};

export default ReceiptPage;
