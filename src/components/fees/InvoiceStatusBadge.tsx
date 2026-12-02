import { Badge } from "@/components/ui/Badge";
import { INVOICE_STATUS_LABEL } from "@/lib/fees";
import type { Invoice } from "@/types/payment";

/** Draft and void read as states of the document; an issued invoice reads as what is owed. */
export const InvoiceStatusBadge = ({ invoice }: { invoice: Pick<Invoice, "status" | "balanceMinor" | "paidMinor"> }) => {
  if (invoice.status !== "ISSUED") {
    return <Badge tone="neutral" dot="hollow">{INVOICE_STATUS_LABEL[invoice.status]}</Badge>;
  }
  if (invoice.balanceMinor <= 0) return <Badge tone="success" dot="filled">Paid</Badge>;
  return <Badge tone={invoice.paidMinor > 0 ? "warning" : "danger"} dot="filled">{invoice.paidMinor > 0 ? "Part-paid" : "Unpaid"}</Badge>;
};
