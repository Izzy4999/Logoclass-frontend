import { useState } from "react";
import { Plus } from "lucide-react";

import { CreateInvoicesForm } from "@/components/fees/CreateInvoicesForm";
import { InvoiceDetail } from "@/components/fees/InvoiceDetail";
import { InvoicesTable } from "@/components/fees/InvoicesTable";
import { ReportCardGateToggle } from "@/components/fees/ReportCardGateToggle";
import Modal from "@/components/shared/Modal";
import PageHeader from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { useInvoicesPage } from "@/hooks/useInvoicesPage";
import { INVOICE_STATUS_LABEL } from "@/lib/fees";
import { cn } from "@/lib/utils";
import type { InvoiceStatus } from "@/types/payment";

const FILTERS: (InvoiceStatus | null)[] = [null, "DRAFT", "ISSUED", "VOID"];

const InvoicesPage = () => {
  const { query, openId, open, setPage, setStatus } = useInvoicesPage();
  const [creating, setCreating] = useState(false);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Invoices"
        description="Bill students, take cash and bank payments, and issue receipts. Balances are worked out from recorded payments."
        className="mb-0"
        action={<Button onClick={() => setCreating(true)}><Plus /> New invoices</Button>}
      />
      <ReportCardGateToggle />
      <Panel>
        <div className="flex flex-wrap gap-1.5 px-6 pt-5" role="tablist" aria-label="Filter by status">
          {FILTERS.map((status) => (
            <button
              key={status ?? "all"}
              type="button"
              role="tab"
              aria-selected={query.status === (status ?? undefined)}
              onClick={() => setStatus(status)}
              className={cn(
                "rounded-full px-3 py-1 text-[13px] font-medium transition",
                query.status === (status ?? undefined) ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent",
              )}
            >
              {status ? INVOICE_STATUS_LABEL[status] : "All"}
            </button>
          ))}
        </div>
        <InvoicesTable query={query} onOpen={open} onPage={setPage} />
      </Panel>

      <Modal open={creating} onClose={() => setCreating(false)} title="New invoices" size="xl">
        <CreateInvoicesForm onDone={() => setCreating(false)} />
      </Modal>
      <Modal open={!!openId} onClose={() => open(null)} title="Invoice" size="lg">
        {openId && <InvoiceDetail invoiceId={openId} onDeleted={() => open(null)} />}
      </Modal>
    </div>
  );
};

export default InvoicesPage;
