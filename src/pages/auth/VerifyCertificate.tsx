import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BadgeCheck, SearchX } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import { FormField } from "@/components/academic/FormField";
import { Skeleton } from "@/components/ui/Skeleton";
import { useVerifyCertificate } from "@/hooks/useVerifyCertificate";
import { PRIMARY_BUTTON, inputClass } from "@/lib/form-styles";
import { formatDate } from "@/lib/utils";
import { verifyCertificateSchema, type VerifyCertificateForm } from "@/schemas/academy";

/** Public page: anyone holding a certificate code can check it was issued. */
const VerifyCertificatePage = () => {
  const [params, setParams] = useSearchParams();
  const code = params.get("code") ?? "";
  const result = useVerifyCertificate(code);
  const { register, handleSubmit, formState: { errors } } = useForm<VerifyCertificateForm>({
    resolver: zodResolver(verifyCertificateSchema),
    defaultValues: { code },
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold">Verify a certificate</h1>
        <p className="text-sm text-muted-foreground">Enter the code printed on the certificate.</p>
      </div>
      <form onSubmit={handleSubmit((form) => setParams({ code: form.code.trim() }))} className="space-y-3">
        <FormField label="Certificate code" htmlFor="certificate-code" error={errors.code?.message}>
          <input id="certificate-code" autoComplete="off" {...register("code")} className={`${inputClass(Boolean(errors.code))} font-mono`} />
        </FormField>
        <button type="submit" className={PRIMARY_BUTTON}>Verify</button>
      </form>
      {result.isLoading && <Skeleton className="h-24 w-full" />}
      {result.isError && (
        <p className="flex items-start gap-2 rounded-lg border border-destructive/40 p-3 text-sm">
          <SearchX className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden />
          No certificate has this code. Check it against the certificate and try again.
        </p>
      )}
      {result.data && (
        <section className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950" aria-live="polite">
          <p className="flex items-center gap-2 font-semibold">
            <BadgeCheck className="h-4 w-4" aria-hidden /> Genuine certificate
          </p>
          <dl className="mt-2 grid grid-cols-[8rem_1fr] gap-y-1">
            <dt className="text-emerald-800">Awarded to</dt>
            <dd>{result.data.learnerName}</dd>
            <dt className="text-emerald-800">Programme</dt>
            <dd>{result.data.programmeName}</dd>
            <dt className="text-emerald-800">Issued by</dt>
            <dd>{result.data.schoolName}</dd>
            <dt className="text-emerald-800">Issued on</dt>
            <dd>{formatDate(result.data.issuedAt)}</dd>
          </dl>
        </section>
      )}
    </div>
  );
};

export default VerifyCertificatePage;
