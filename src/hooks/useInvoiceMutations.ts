import { useMutation, useQueryClient } from "@tanstack/react-query";

import { invoicesApi } from "@/api/payments";
import { toastApiError } from "@/lib/api-error";
import { FEES_QUERY_KEY } from "@/lib/fees";
import { formatMinor } from "@/lib/money";
import { toast } from "@/lib/toast";
import type { CreateInvoicesInput, Invoice, RecordPaymentInput } from "@/types/payment";

/** Every ledger change refreshes the invoice lists and the open invoice. */
export const useInvoiceMutations = () => {
  const queryClient = useQueryClient();
  const refresh = async (invoice?: Invoice): Promise<void> => {
    if (invoice) queryClient.setQueryData(FEES_QUERY_KEY.invoice(invoice.id), { data: { data: invoice } });
    await queryClient.invalidateQueries({ queryKey: FEES_QUERY_KEY.INVOICES });
    if (invoice) await queryClient.invalidateQueries({ queryKey: FEES_QUERY_KEY.invoice(invoice.id) });
  };

  const create = useMutation({
    mutationFn: (input: CreateInvoicesInput) => invoicesApi.create(input),
    onSuccess: async (res) => {
      const count = res.data.data.length;
      toast.success(`${count} draft invoice${count === 1 ? "" : "s"} created`, "Review, then issue to send them to students and parents.");
      await refresh();
    },
    onError: toastApiError("Could not create the invoices"),
  });

  const issue = useMutation({
    mutationFn: (id: string) => invoicesApi.issue(id),
    onSuccess: async (res) => {
      toast.success(`Invoice #${res.data.data.number} issued`, "The student and their parents can now see and pay it.");
      await refresh(res.data.data);
    },
    onError: toastApiError("Could not issue the invoice"),
  });

  const voidInvoice = useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => invoicesApi.void(id, reason),
    onSuccess: async (res) => {
      toast.success(`Invoice #${res.data.data.number} voided`);
      await refresh(res.data.data);
    },
    onError: toastApiError("Could not void the invoice"),
  });

  const removeDraft = useMutation({
    mutationFn: (id: string) => invoicesApi.removeDraft(id),
    onSuccess: async () => {
      toast.success("Draft invoice deleted");
      await refresh();
    },
    onError: toastApiError("Could not delete the draft"),
  });

  const recordPayment = useMutation({
    mutationFn: ({ invoiceId, input }: { invoiceId: string; input: RecordPaymentInput }) =>
      invoicesApi.recordPayment(invoiceId, input),
    onSuccess: async (res, { input }) => {
      const invoice = res.data.data;
      toast.success(
        `${formatMinor(input.amountMinor, invoice.currency)} recorded and receipted`,
        `Balance now ${formatMinor(invoice.balanceMinor, invoice.currency)}.`,
      );
      await refresh(invoice);
    },
    onError: toastApiError("Could not record the payment"),
  });

  const reversePayment = useMutation({
    mutationFn: ({ paymentId, reason }: { paymentId: string; reason: string }) =>
      invoicesApi.reversePayment(paymentId, reason),
    onSuccess: async (res) => {
      toast.success("Payment reversed", "The receipt stays on record, marked reversed.");
      await refresh(res.data.data);
    },
    onError: toastApiError("Could not reverse the payment"),
  });

  return { create, issue, voidInvoice, removeDraft, recordPayment, reversePayment };
};
