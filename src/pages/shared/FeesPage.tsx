import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import { FeeCatalogTable } from "@/components/fees/FeeCatalogTable";
import { FeeForm } from "@/components/fees/FeeForm";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import Modal from "@/components/shared/Modal";
import PageHeader from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { useFeeMutations } from "@/hooks/useFeeCatalog";
import { FEES_ROUTE } from "@/lib/fees";
import type { Fee } from "@/types/payment";

type Editing = { fee?: Fee } | null;

/** The school's list of fees. Billing a student happens on Invoices, which use these as lines. */
const FeesPage = () => {
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Editing>(null);
  const [removing, setRemoving] = useState<Fee | null>(null);
  const { remove } = useFeeMutations();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Fees"
        description="What the school charges. Bill students from Invoices."
        className="mb-0"
        action={
          <div className="flex gap-2">
            <Button variant="secondary" asChild><Link to={FEES_ROUTE.INVOICES}>Invoices</Link></Button>
            <Button onClick={() => setEditing({})}><Plus /> Add fee</Button>
          </div>
        }
      />
      <Panel>
        <FeeCatalogTable page={page} onPage={setPage} onEdit={(fee) => setEditing({ fee })} onRemove={setRemoving} />
      </Panel>
      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing?.fee ? "Edit fee" : "Add fee"} size="lg">
        {editing && <FeeForm fee={editing.fee} onDone={() => setEditing(null)} />}
      </Modal>
      <ConfirmDialog
        open={removing !== null}
        onClose={() => setRemoving(null)}
        onConfirm={() => removing && remove.mutate(removing.id, { onSuccess: () => setRemoving(null) })}
        title="Remove fee"
        message={`Remove ${removing?.name ?? "this fee"} from the list? Invoices already raised keep their lines.`}
        confirmLabel="Remove"
        loading={remove.isPending}
      />
    </div>
  );
};

export default FeesPage;
