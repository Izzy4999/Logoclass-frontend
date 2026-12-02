import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import EmptyState from "@/components/shared/EmptyState";
import { QueryErrorPanel } from "@/components/super/QueryErrorPanel";
import { Panel } from "@/components/ui/Panel";
import { RowSkeleton } from "@/components/ui/Skeleton";
import { useSchoolsBilling } from "@/hooks/useSchoolsBilling";
import { schoolRoute } from "@/lib/platform";
import type { SchoolBillingRow } from "@/types/platform";

export interface BillingColumn {
  header: string;
  numeric?: boolean;
  cell: (row: SchoolBillingRow) => ReactNode;
}

interface SchoolsBillingTableProps {
  columns: BillingColumn[];
  tab: string;
  sort?: (a: SchoolBillingRow, b: SchoolBillingRow) => number;
}

/** Every school, one row each; the Subscriptions and Collections pages choose the columns. */
export const SchoolsBillingTable = ({ columns, tab, sort }: SchoolsBillingTableProps) => {
  const schools = useSchoolsBilling();
  if (schools.isError) {
    return <QueryErrorPanel title="We could not load schools." error={schools.error} onRetry={() => schools.refetch()} />;
  }
  const rows = sort ? [...(schools.data ?? [])].sort(sort) : (schools.data ?? []);

  return (
    <Panel className="overflow-x-auto">
      {schools.isPending ? (
        <div className="p-5">{Array.from({ length: 6 }, (_, i) => <RowSkeleton key={i} cols={columns.length + 1} />)}</div>
      ) : rows.length === 0 ? (
        <EmptyState title="No schools yet" description="Schools appear here once they register." />
      ) : (
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-3 font-medium">School</th>
              {columns.map((column) => (
                <th key={column.header} className={column.numeric ? "px-5 py-3 text-right font-medium" : "px-5 py-3 font-medium"}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.tenantId} className="transition-colors hover:bg-accent/50">
                <td className="px-5 py-3">
                  <Link to={`${schoolRoute(row.tenantId)}?tab=${tab}`} className="font-medium hover:underline">
                    {row.name}
                  </Link>
                </td>
                {columns.map((column) => (
                  <td key={column.header} className={column.numeric ? "px-5 py-3 text-right tabular-nums" : "px-5 py-3"}>
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Panel>
  );
};
