import { Wallet } from "lucide-react";

import { StudentInvoiceCard } from "@/components/fees/StudentInvoiceCard";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useMyInvoices } from "@/hooks/useInvoices";
import { FEES_ROUTE } from "@/lib/fees";
import { formatMinor } from "@/lib/money";

const MyFeesPage = () => {
  const { data: invoices, isLoading, isError } = useMyInvoices();
  const owed = (invoices ?? []).filter((i) => i.status === "ISSUED" && i.balanceMinor > 0);
  const currency = invoices?.[0]?.currency;

  return (
    <div className="space-y-5">
      <PageHeader
        title="My fees"
        description={
          invoices && invoices.length > 0
            ? `${formatMinor(owed.reduce((sum, i) => sum + i.balanceMinor, 0), currency)} outstanding across ${owed.length} invoice${owed.length === 1 ? "" : "s"}.`
            : "Invoices from your school, what is left to pay, and your receipts."
        }
        className="mb-0"
      />
      {isLoading && <Skeleton className="h-72 w-full" />}
      {isError && <p className="text-sm text-destructive">Your fees could not be loaded. Please try again.</p>}
      {invoices && invoices.length === 0 && (
        <EmptyState icon={Wallet} title="No invoices" description="Invoices your school issues to you appear here, with receipts for every payment." />
      )}
      {invoices?.map((invoice) => <StudentInvoiceCard key={invoice.id} invoice={invoice} receiptHref={FEES_ROUTE.myReceipt} />)}
    </div>
  );
};

export default MyFeesPage;
