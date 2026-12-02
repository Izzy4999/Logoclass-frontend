import PageHeader from "@/components/shared/PageHeader";
import { type BillingColumn, SchoolsBillingTable } from "@/components/super/SchoolsBillingTable";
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
  <div>
    <PageHeader title="Collections" description="How each school collects fees, and what came in over the last 30 days." />
    <SchoolsBillingTable
      columns={COLUMNS}
      tab="subscription"
      sort={(a, b) => b.feesCollectedMinor - a.feesCollectedMinor}
    />
  </div>
);

export default Collections;
