import { OwnKeysForm } from "@/components/super/OwnKeysForm";
import { SettlementAccountForm } from "@/components/super/SettlementAccountForm";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { usePaymentCollection } from "@/hooks/usePaymentCollection";
import { COLLECTION_MODE_LABEL } from "@/lib/fees";
import type { CollectionMode } from "@/types/payment";

const MODES: CollectionMode[] = ["PLATFORM", "OWN_KEYS"];

/** Where this school's online fee payments settle. Saved keys and account numbers only ever come back masked. */
export const PaymentCollectionPanel = ({ tenantId }: { tenantId: string }) => {
  const { collection, saveOwnKeys, saveSettlementAccount, setMode } = usePaymentCollection(tenantId);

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
            ? "Platform collection is not configured on this server (PLATFORM_PAYSTACK_SECRET_KEY and PLATFORM_COLLECTION_PERCENT)."
            : `By default fees go through Logoclass's account, with ${view.platformPercent}% kept and the rest settled to the school's sub-account.`
        }
        action={
          <span className="inline-flex items-center gap-2">
            <StatusSeal state={view.ready ? "sealed" : "pending"} size="sm" label={view.ready ? "Ready" : "Not ready"} />
            <span className="text-sm font-medium">{view.ready ? "Ready" : "Not ready"}</span>
          </span>
        }
      />
      <div className="space-y-6 px-5 pb-6 pt-4 sm:px-6">
        <div role="radiogroup" aria-label="Collection mode" className="flex flex-wrap gap-2">
          {MODES.map((mode) => (
            <Button
              key={mode}
              role="radio"
              aria-checked={view.mode === mode}
              variant={view.mode === mode ? "primary" : "secondary"}
              size="sm"
              disabled={setMode.isPending || view.mode === mode}
              onClick={() => setMode.mutate(mode)}
            >
              {COLLECTION_MODE_LABEL[mode]}
            </Button>
          ))}
        </div>

        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold">Settlement account (platform mode)</h3>
            {view.settlementAccount && <Badge tone="success" dot="filled">Sub-account {view.settlementAccount.subaccountCode}</Badge>}
          </div>
          {view.settlementAccount && (
            <p className="text-sm text-muted-foreground">
              {view.settlementAccount.businessName} · account ending {view.settlementAccount.accountNumberLast4}
            </p>
          )}
          <SettlementAccountForm isPending={saveSettlementAccount.isPending} onSubmit={(input) => saveSettlementAccount.mutate(input)} />
        </section>

        <section className="space-y-3 border-t border-border pt-5">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold">School's own keys</h3>
            {view.ownKeys && <Badge tone="neutral">{view.ownKeys.provider}</Badge>}
          </div>
          {view.ownKeys && (
            <p className="text-sm text-muted-foreground">
              Secret key saved: <span className="font-mono">••••{view.ownKeys.secretKeyLast4}</span>
              {view.ownKeys.hasWebhookSecret ? " · webhook hash saved" : ""}
            </p>
          )}
          <OwnKeysForm isPending={saveOwnKeys.isPending} onSubmit={(input) => saveOwnKeys.mutate(input)} />
        </section>
      </div>
    </Panel>
  );
};
