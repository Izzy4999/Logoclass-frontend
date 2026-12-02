import { Link } from "react-router-dom";

import { ACADEMIC_RECORDS_ROUTE } from "@/lib/academic-records";
import { CARD } from "@/lib/form-styles";
import { cn, formatDateTime } from "@/lib/utils";
import type { TranscriptSummary } from "@/types/academic-records";

export const TranscriptVersionList = ({ transcripts }: { transcripts: TranscriptSummary[] }) => (
  <section className={cn(CARD, "p-5")} aria-labelledby="transcript-versions-heading">
    <h2 id="transcript-versions-heading" className="text-sm font-semibold">Issued transcripts</h2>
    {transcripts.length === 0 ? (
      <p className="mt-2 text-sm text-muted-foreground">No transcript has been issued yet.</p>
    ) : (
      <ul className="mt-2 divide-y divide-border">
        {transcripts.map((t) => (
          <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
            <div>
              <Link to={ACADEMIC_RECORDS_ROUTE.view(t.id)} className="font-medium text-primary hover:underline">
                Version {t.version}
              </Link>
              <span className="ml-2 text-muted-foreground">
                {formatDateTime(t.issuedAt)} by {t.issuedBy.firstName} {t.issuedBy.lastName}
              </span>
              {t.reason && <p className="text-xs text-muted-foreground">{t.reason}</p>}
            </div>
            <span className="tabular-nums text-muted-foreground">CGPA {t.cgpa ?? "0.00"}</span>
          </li>
        ))}
      </ul>
    )}
  </section>
);
