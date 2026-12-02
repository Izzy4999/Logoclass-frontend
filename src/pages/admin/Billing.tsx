import PageHeader from "@/components/shared/PageHeader";
import { BillingInvoiceList } from "@/components/billing/BillingInvoiceList";
import { BillingStateNotice } from "@/components/billing/BillingStateNotice";
import { BillingStatusBadge } from "@/components/billing/BillingStatusBadge";
import { CreditsSummary } from "@/components/billing/CreditsSummary";
import { TopUpForm } from "@/components/billing/TopUpForm";
import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { useBillingReturn } from "@/hooks/useBillingReturn";
import { useSchoolBilling } from "@/hooks/useSchoolBilling";
import { BASIS_LABEL } from "@/lib/billing";

/** The school's own Logoclass bill. Reachable even when the school is read-only or suspended. */
const BillingPage = () => {
  const { overview, pay, topUp, verify } = useSchoolBilling();
  useBillingReturn(verify);

  if (overview.isLoading) return <Skeleton className="h-96 w-full" />;
  if (overview.isError || !overview.data) {
    return <p className="text-sm text-destructive">Billing could not be loaded.</p>;
  }
  const { state, subscription, invoices, credits } = overview.data;
  const paying = pay.isPending || topUp.isPending;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Billing"
        description="Your Logoclass plan, what is due, and your credit balance."
        className="mb-0"
      />

      <Panel>
        <PanelHeader
          title={subscription ? subscription.plan.name : "No plan yet"}
          description={subscription ? BASIS_LABEL[subscription.basis] : undefined}
          action={<BillingStatusBadge status={state.status} />}
        />
        <div className="px-5 pb-5 pt-2 sm:px-6">
          <BillingStateNotice state={state} />
        </div>
        <div className="border-t border-border">
          <BillingInvoiceList
            invoices={invoices}
            actions={(invoice) => (
              <Button size="sm" disabled={paying} onClick={() => pay.mutate(invoice.id)}>
                Pay with Paystack
              </Button>
            )}
          />
        </div>
      </Panel>

      <Panel>
        <PanelHeader title="Credits" description="Each paid plan invoice adds the plan's allowance. When credits run out, only the feature that uses them pauses." />
        <CreditsSummary credits={credits}>
          {subscription && (
            <TopUpForm
              creditPriceMinor={subscription.plan.creditPriceMinor}
              currency={subscription.plan.currency}
              isPending={paying}
              onSubmit={(count) => topUp.mutate(count)}
            />
          )}
        </CreditsSummary>
      </Panel>
    </div>
  );
};

export default BillingPage;
