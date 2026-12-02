import PageHeader from "@/components/shared/PageHeader";
import { BillingStateBadge } from "@/components/super/BillingStateBadge";
import { type BillingColumn, SchoolsBillingTable } from "@/components/super/SchoolsBillingTable";
import { billingStateLine } from "@/lib/platform-copy";
import type { BillingStatus, SchoolBillingRow } from "@/types/platform";

// Schools that need a person sort first.
const URGENCY: Record<BillingStatus, number> = { READ_ONLY: 0, SUSPENDED: 1, PAST_DUE: 2, TRIALING: 3, NONE: 4, ACTIVE: 5 };
const byUrgency = (a: SchoolBillingRow, b: SchoolBillingRow): number => URGENCY[a.state.status] - URGENCY[b.state.status];

const COLUMNS: BillingColumn[] = [
  { header: "Plan", cell: (row) => row.plan ?? <span className="text-muted-foreground">No plan</span> },
  { header: "State", cell: (row) => <BillingStateBadge status={row.state.status} /> },
  { header: "Detail", cell: (row) => <span className="text-muted-foreground">{billingStateLine(row.state)}</span> },
];

const Subscriptions = () => (
  <div>
    <PageHeader title="Subscriptions" description="Every school's plan and billing state, schools that need action first." />
    <SchoolsBillingTable columns={COLUMNS} tab="subscription" sort={byUrgency} />
  </div>
);

export default Subscriptions;
