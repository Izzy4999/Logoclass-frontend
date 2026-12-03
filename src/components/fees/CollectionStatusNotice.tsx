import { SettlementAccountForm } from "@/components/super/SettlementAccountForm";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { useCollectionStatus, useSaveSettlementAccount } from "@/hooks/useCollectionStatus";
import { COLLECTION_MODE_LABEL } from "@/lib/fees";

/** Where the school's online fees settle, and the bank it is paid out to (shown masked; changing it replaces it). */
export const CollectionStatusNotice = () => {
  const { data: status, isLoading, isError } = useCollectionStatus();
  const save = useSaveSettlementAccount();

  if (isLoading) return <Skeleton className="h-28 w-full" />;
  if (isError || !status) return <p className="text-sm text-destructive">Online payment status could not be loaded.</p>;

  return (
    <Panel>
      <PanelHeader
        title="Online fee payments"
        description={COLLECTION_MODE_LABEL[status.mode]}
        action={<StatusSeal state={status.ready ? "sealed" : "pending"} label={status.ready ? "Ready" : "Not set up"} />}
      />
      <p className="px-5 pb-5 pt-2 text-sm text-muted-foreground sm:px-6">
        {status.ready
          ? "Students and parents can pay invoices online. Money settles to the school's account."
          : "Online payment is not set up yet. Add the bank account your fees should be paid out to; until then, record cash and bank payments on each invoice."}
      </p>
      <div className="border-t border-border px-5 py-5 sm:px-6">
        <h3 className="text-sm font-semibold">Payout bank account</h3>
        <p className="mb-4 mt-0.5 text-sm text-muted-foreground">
          {status.settlementAccount
            ? `${status.settlementAccount.businessName} · account ending ${status.settlementAccount.accountNumberLast4}. Saving a new one replaces it.`
            : "Withdrawals from your school's wallet are paid here. Logoclass approves each withdrawal before it is sent."}
        </p>
        <SettlementAccountForm isPending={save.isPending} onSubmit={(input) => save.mutate(input)} />
      </div>
    </Panel>
  );
};
