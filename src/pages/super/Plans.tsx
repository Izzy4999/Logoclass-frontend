import { useState } from "react";
import { Plus } from "lucide-react";

import PageHeader from "@/components/shared/PageHeader";
import { PlanForm } from "@/components/super/PlanForm";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { usePlans } from "@/hooks/usePlans";
import { bandLabel } from "@/lib/billing";
import { formatMinor } from "@/lib/money";
import type { Plan } from "@/types/billing";

type Editing = Plan | "new" | null;

/** Super-admin: the Logoclass price list. */
const PlansPage = () => {
  const { plans, savePlan } = usePlans();
  const [editing, setEditing] = useState<Editing>(null);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Plans"
        description="What schools pay per student each session, what academies pay per enrolment, and the credits and features each plan includes."
        className="mb-0"
        action={<Button onClick={() => setEditing("new")}><Plus /> New plan</Button>}
      />

      {editing && (
        <Panel className="p-5 sm:p-6">
          <PlanForm
            key={editing === "new" ? "new" : editing.id}
            plan={editing === "new" ? null : editing}
            isPending={savePlan.isPending}
            onCancel={() => setEditing(null)}
            onSubmit={(input) =>
              savePlan.mutate(
                { id: editing === "new" ? undefined : editing.id, input },
                { onSuccess: () => setEditing(null) },
              )
            }
          />
        </Panel>
      )}

      {plans.isLoading && <Skeleton className="h-48 w-full" />}
      {plans.isError && <p className="text-sm text-destructive">Plans could not be loaded.</p>}
      {plans.data?.length === 0 && <p className="text-sm text-muted-foreground">No plans yet. Create the first one.</p>}

      <div className="grid gap-4 lg:grid-cols-2">
        {plans.data?.map((plan) => (
          <Panel key={plan.id} className="flex flex-col gap-4 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="min-w-0">
                <h2 className="font-display text-lg font-semibold">{plan.name}</h2>
                <p className="font-mono text-xs text-muted-foreground">{plan.code}</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                {!plan.isActive && <Badge>Retired</Badge>}
                <Badge tone="ink">{plan.schools} {plan.schools === 1 ? "school" : "schools"}</Badge>
              </div>
            </div>
            <p className="font-display text-3xl font-semibold tabular-nums">
              {formatMinor(plan.pricePerStudentMinor, plan.currency)}
              <span className="ml-1 text-sm font-normal text-muted-foreground">per student per session</span>
            </p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <dt className="text-muted-foreground">Credits included</dt>
              <dd className="text-right tabular-nums">{plan.includedCredits.toLocaleString()}</dd>
              <dt className="text-muted-foreground">Top-up credit</dt>
              <dd className="text-right tabular-nums">{formatMinor(plan.creditPriceMinor, plan.currency)}</dd>
              {plan.lengthBands.map((band, index) => (
                <div key={band.maxDays ?? "open"} className="contents">
                  <dt className="text-muted-foreground">{bandLabel(band.maxDays, plan.lengthBands[index - 1]?.maxDays ?? null)}</dt>
                  <dd className="text-right tabular-nums">{formatMinor(band.priceMinor, plan.currency)} / learner</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-muted-foreground">{plan.features.length} features switched on</p>
            <Button variant="secondary" size="sm" className="self-start" onClick={() => setEditing(plan)}>Edit plan</Button>
          </Panel>
        ))}
      </div>
    </div>
  );
};

export default PlansPage;
