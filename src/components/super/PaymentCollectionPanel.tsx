// import { OwnKeysForm } from "@/components/super/OwnKeysForm"; // own keys are switched off for now
import { SettlementAccountForm } from "@/components/super/SettlementAccountForm";
import { WalletSummary } from "@/components/wallet/WalletSummary";
import { Badge } from "@/components/ui/Badge";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { usePaymentCollection } from "@/hooks/usePaymentCollection";
import { useSchoolWallet } from "@/hooks/useSchoolWallet";

/** How this school is paid: fees land in Logoclass's Bachs account, its share sits in its wallet, withdrawals go to this bank. */
export const PaymentCollectionPanel = ({ tenantId }: { tenantId: string }) => {
  const { collection, saveSettlementAccount } = usePaymentCollection(tenantId);
  const wallet = useSchoolWallet(tenantId);

  if (collection.isLoading) return <Skeleton className="h-72 w-full" />;
  if (collection.isError || !collection.data) {
    return <p className="text-sm text-destructive">Payment collection could not be loaded.</p>;
  }
  const view = collection.data;

  return (
    <Panel>
      <PanelHeader
        title="Fee collection"
        description={
          view.platformPercent === null
            ? "Bachs is not configured on this server (BACHS_SECRET_KEY and PLATFORM_COLLECTION_PERCENT)."
            : `Fees are paid into Logoclass's Bachs account. Logoclass keeps ${view.platformPercent}%; the rest goes to the school's wallet.`
        }
        action={
          <span className="inline-flex items-center gap-2">
            <StatusSeal state={view.ready ? "sealed" : "pending"} size="sm" label={view.ready ? "Ready" : "Not ready"} />
            <span className="text-sm font-medium">{view.ready ? "Ready" : "Not ready"}</span>
          </span>
        }
      />
      {wallet.data && <WalletSummary wallet={wallet.data} />}
      <div className="space-y-6 border-t border-border px-5 pb-6 pt-5 sm:px-6">
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold">Payout bank</h3>
            {view.settlementAccount && <Badge tone="success" dot="filled">Saved with Bachs</Badge>}
          </div>
          {view.settlementAccount ? (
            <p className="text-sm text-muted-foreground">
              {view.settlementAccount.businessName} · account ending {view.settlementAccount.accountNumberLast4}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">Online payment stays off for this school until a payout bank is saved.</p>
          )}
          <SettlementAccountForm tenantId={tenantId} isPending={saveSettlementAccount.isPending} onSubmit={(input) => saveSettlementAccount.mutate(input)} />
        </section>

        {/* Own keys are switched off for now: every school collects through Logoclass's Bachs account.
        <section className="space-y-3 border-t border-border pt-5">
          <h3 className="text-sm font-semibold">School's own keys</h3>
          <OwnKeysForm isPending={saveOwnKeys.isPending} onSubmit={(input) => saveOwnKeys.mutate(input)} />
        </section>
        */}
      </div>
    </Panel>
  );
};
