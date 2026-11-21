import { BillingInvoiceList } from "@/components/billing/BillingInvoiceList";
import { BillingStateNotice } from "@/components/billing/BillingStateNotice";
import { BillingStatusBadge } from "@/components/billing/BillingStatusBadge";
import { IssueInvoiceForm } from "@/components/super/IssueInvoiceForm";
import { MarkPaidForm } from "@/components/super/MarkPaidForm";
import { SubscriptionForm } from "@/components/super/SubscriptionForm";
import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { usePlans } from "@/hooks/usePlans";
import { useTenantBilling } from "@/hooks/useTenantBilling";

/** Super-admin: this school's Logoclass plan, invoices, bank transfers and suspension. */
export const TenantBillingPanel = ({ tenantId }: { tenantId: string }) => {
  const { overview, setSubscription, issueInvoice, markPaid, voidInvoice, setSuspended } = useTenantBilling(tenantId);
  const { plans } = usePlans();

  if (overview.isLoading || plans.isLoading) return <Skeleton className="h-72 w-full" />;
  if (overview.isError || !overview.data) {
    return <p className="text-sm text-destructive">Billing could not be loaded.</p>;
  }
  const { state, subscription, invoices, credits } = overview.data;
  const suspended = Boolean(subscription?.suspendedAt);

  return (
    <Panel>
      <PanelHeader
        title="Logoclass billing"
        description={`${credits.balance.toLocaleString()} credits left`}
        action={<BillingStatusBadge status={state.status} />}
      />
      <div className="space-y-6 px-5 pb-6 pt-3 sm:px-6">
        <BillingStateNotice state={state} />

        <section className="space-y-3">
          <h3 className="text-sm font-semibold">Plan</h3>
          <SubscriptionForm
            plans={plans.data ?? []}
            current={subscription && { planId: subscription.plan.id, basis: subscription.basis }}
            isPending={setSubscription.isPending}
            onSubmit={(input) => setSubscription.mutate(input)}
          />
        </section>

        {subscription && (
          <section className="space-y-3 border-t border-border pt-5">
            <h3 className="text-sm font-semibold">Issue an invoice</h3>
            <IssueInvoiceForm
              key={subscription.basis}
              basis={subscription.basis}
              isPending={issueInvoice.isPending}
              onSubmit={(input) => issueInvoice.mutate(input)}
            />
          </section>
        )}

        <section className="-mx-5 border-t border-border pt-3 sm:-mx-6">
          <h3 className="px-5 pb-1 text-sm font-semibold sm:px-6">Invoices</h3>
          <BillingInvoiceList
            invoices={invoices}
            actions={(invoice) => (
              <>
                <MarkPaidForm
                  isPending={markPaid.isPending}
                  onSubmit={(note) => markPaid.mutate({ invoiceId: invoice.id, note })}
                />
                <Button size="sm" variant="ghost" disabled={voidInvoice.isPending} onClick={() => voidInvoice.mutate(invoice.id)}>
                  Void
                </Button>
              </>
            )}
          />
        </section>

        {subscription && (
          <section className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <p className="text-sm text-muted-foreground">
              {suspended
                ? "Suspended: nobody at the school can use Logoclass except to sign in and pay."
                : "Suspending stops all use of Logoclass at this school until it is restored."}
            </p>
            <Button
              size="sm"
              variant={suspended ? "secondary" : "danger"}
              disabled={setSuspended.isPending}
              onClick={() => setSuspended.mutate(!suspended)}
            >
              {suspended ? "Restore school" : "Suspend school"}
            </Button>
          </section>
        )}
      </div>
    </Panel>
  );
};
