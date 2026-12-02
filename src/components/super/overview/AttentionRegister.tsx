import { Check } from "lucide-react";
import { Link } from "react-router-dom";

import { BillingStateBadge } from "@/components/super/BillingStateBadge";
import { RoleLockNote } from "@/components/super/RoleLockNote";
import { AttentionGroup } from "@/components/super/overview/AttentionGroup";
import { AttentionRow } from "@/components/super/overview/AttentionRow";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { usePlatformRole } from "@/hooks/usePlatformRole";
import { useSchoolStatus } from "@/hooks/useSchoolStatus";
import { schoolRoute } from "@/lib/platform";
import { billingStateLine } from "@/lib/platform-copy";
import { formatRelative } from "@/lib/utils";
import type { PlatformOverview } from "@/types/platform";

/** The Overview's focal task: everything a person must act on, with the fix inline where the role allows it. */
export const AttentionRegister = ({ attention }: { attention: PlatformOverview["attention"] }) => {
  const { can } = usePlatformRole();
  const status = useSchoolStatus();
  const total = attention.pendingApprovals.length + attention.billing.length + attention.failedPayments.length;

  return (
    <Panel className="pb-3">
      <PanelHeader title="Needs attention" description={total ? `${total} waiting` : "All clear"} />
      <div className="px-5 sm:px-6">
        {total === 0 ? (
          <div className="py-8 text-center">
            <p className="font-display text-xl font-semibold">Nothing waiting</p>
            <p className="mt-1 text-sm text-muted-foreground">
              No school needs approval, every subscription is paid up, and no fee payment failed in the last 24 hours.
            </p>
          </div>
        ) : (
          <>
            <AttentionGroup title="Waiting for approval" count={attention.pendingApprovals.length}>
              {attention.pendingApprovals.map((school) => (
                <AttentionRow
                  key={school.id}
                  tenantId={school.id}
                  name={school.name}
                  detail={`Registered ${formatRelative(school.createdAt)}`}
                  actions={
                    <>
                      <Button
                        size="sm"
                        disabled={!can("MANAGE_SCHOOLS") || status.isPending}
                        onClick={() => status.mutate({ tenantId: school.id, status: "ACTIVE", name: school.name })}
                      >
                        <Check aria-hidden="true" />
                        Approve
                      </Button>
                      <Button size="sm" variant="secondary" asChild>
                        <Link to={schoolRoute(school.id)}>Review</Link>
                      </Button>
                    </>
                  }
                />
              ))}
            </AttentionGroup>
            <RoleLockNote action="MANAGE_SCHOOLS" />
            <AttentionGroup title="Past due, read-only or trial ending" count={attention.billing.length}>
              {attention.billing.map((row) => (
                <AttentionRow
                  key={row.tenantId}
                  tenantId={row.tenantId}
                  name={row.name}
                  badge={<BillingStateBadge status={row.state.status} />}
                  detail={billingStateLine(row.state)}
                  actions={
                    <Button size="sm" variant="secondary" asChild>
                      <Link to={`${schoolRoute(row.tenantId)}?tab=subscription`}>Open billing</Link>
                    </Button>
                  }
                />
              ))}
            </AttentionGroup>
            <AttentionGroup title="Failed fee payments, last 24 hours" count={attention.failedPayments.length}>
              {attention.failedPayments.map((row) => (
                <AttentionRow
                  key={row.tenantId}
                  tenantId={row.tenantId}
                  name={row.name}
                  badge={<Badge tone="warning">{row.count} failed</Badge>}
                  detail={`Last ${formatRelative(row.lastAt)}`}
                  actions={
                    <Button size="sm" variant="secondary" asChild>
                      <Link to={`${schoolRoute(row.tenantId)}?tab=activity`}>See activity</Link>
                    </Button>
                  }
                />
              ))}
            </AttentionGroup>
          </>
        )}
      </div>
    </Panel>
  );
};
