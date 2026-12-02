import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { useCollectionStatus } from "@/hooks/useCollectionStatus";
import { COLLECTION_MODE_LABEL } from "@/lib/fees";

/** A school sees where its online fees settle; Logoclass sets this up, and no key is shown here. */
export const CollectionStatusNotice = () => {
  const { data: status, isLoading, isError } = useCollectionStatus();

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
          : "Online payment is not set up yet. Logoclass support connects your school's settlement account; until then, record cash and bank payments on each invoice."}
      </p>
    </Panel>
  );
};
