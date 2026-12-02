import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

import { CertificateCard } from "@/components/academy/CertificateCard";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useMyCertificates, useMyProgrammes } from "@/hooks/useMyProgrammes";
import { ACADEMY_ROUTE } from "@/lib/academy";
import { CARD } from "@/lib/form-styles";
import { cn, formatDate } from "@/lib/utils";

const MyProgrammesPage = () => {
  const programmes = useMyProgrammes();
  const certificates = useMyCertificates();

  return (
    <div className="space-y-5">
      <PageHeader title="My programmes" description="Your programmes, progress and certificates." className="mb-0" />
      {programmes.isLoading && <Skeleton className="h-40 w-full" />}
      {programmes.isError && <p className="text-sm text-destructive">Your programmes could not be loaded.</p>}
      {programmes.data?.length === 0 && (
        <EmptyState icon={GraduationCap} title="No programmes yet" description="Programmes you are enrolled on appear here." />
      )}
      <ul className="grid gap-3 sm:grid-cols-2">
        {programmes.data?.map((p) => (
          <li key={p.id}>
            <Link to={ACADEMY_ROUTE.programme(p.id)} className={cn(CARD, "block p-4 transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring")}>
              <p className="text-sm font-semibold">{p.programme.name}</p>
              <p className="text-xs text-muted-foreground">
                {p.class?.name ?? "Self-paced"} · {formatDate(p.startedAt)} to {formatDate(p.accessEndsAt)}
              </p>
              <p className="mt-2 text-xs font-medium">{p.status === "COMPLETED" ? "Completed" : "In progress"}</p>
            </Link>
          </li>
        ))}
      </ul>
      {certificates.data && certificates.data.length > 0 && (
        <section aria-labelledby="certificates-heading" className="space-y-2">
          <h2 id="certificates-heading" className="text-sm font-semibold">Certificates</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {certificates.data.map((c) => (
              <CertificateCard key={c.code} code={c.code} title={c.programmeName} issuedAt={c.issuedAt} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MyProgrammesPage;
