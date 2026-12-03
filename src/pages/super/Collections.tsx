import PageHeader from "@/components/shared/PageHeader";
import { type BillingColumn, SchoolsBillingTable } from "@/components/super/SchoolsBillingTable";
import { WithdrawalQueue } from "@/components/super/WithdrawalQueue";
import { Badge } from "@/components/ui/Badge";
import { formatMinor } from "@/lib/money";

const COLUMNS: BillingColumn[] = [
  {
    header: "Collects through",
    cell: (row) => <Badge tone={row.collectionMode === "PLATFORM" ? "ink" : "neutral"}>{row.collectionMode === "PLATFORM" ? "Logoclass" : "Own keys"}</Badge>,
  },
  { header: "Fees collected, 30 days", numeric: true, cell: (row) => formatMinor(row.feesCollectedMinor) },
];

const Collections = () => (
  <div className="space-y-5">
    <PageHeader title="Collections" description="Fees schools collect through Logoclass's Bachs account, and the withdrawals they ask for." className="mb-0" />
    <WithdrawalQueue />
    <SchoolsBillingTable
      columns={COLUMNS}
      tab="subscription"
      sort={(a, b) => b.feesCollectedMinor - a.feesCollectedMinor}
    />
  </div>
);

export default Collections;
