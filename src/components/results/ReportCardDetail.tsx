import { Download, Loader2 } from "lucide-react";

import { useDownloadReportCards } from "@/hooks/useDownloadReportCards";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { CARD, SECONDARY_BUTTON } from "@/lib/form-styles";
import { SCORE_CELL_CODE, ordinal } from "@/lib/results";
import { cn } from "@/lib/utils";
import type { ReportCard, ReportCardSubject } from "@/types/result";

interface ReportCardDetailProps {
  card: ReportCard;
}

const scoreText = (component: ReportCardSubject["components"][number]): string => {
  if (!component.status) return "";
  if (component.status === "SCORED") return String(Number(component.score ?? 0));
  return SCORE_CELL_CODE[component.status];
};

export const ReportCardDetail = ({ card }: ReportCardDetailProps) => {
  const { labels } = useSchoolLabels();
  const { one } = useDownloadReportCards();
  const componentNames = [...new Set(card.subjects.flatMap((s) => s.components.map((c) => c.name)))];

  return (
    <article className={cn(CARD, "overflow-hidden")} aria-labelledby={`card-${card.id}`}>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 px-5 py-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {card.academicYearName} · {labels.class.singular} {card.className}
          </p>
          <h2 id={`card-${card.id}`} className="text-lg font-semibold">{labels.term.singular} {card.termName}</h2>
        </div>
        <dl className="flex gap-6 text-right">
          <div>
            <dt className="text-xs text-muted-foreground">Average</dt>
            <dd className="text-2xl font-bold tabular-nums">{card.average ?? "0.00"}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Position</dt>
            <dd className="text-2xl font-bold tabular-nums">
              {card.position ? ordinal(card.position) : 0}
              <span className="text-sm font-normal text-muted-foreground"> of {card.classSize}</span>
            </dd>
          </div>
        </dl>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-5 py-2 text-left font-medium">{labels.subject.singular}</th>
              {componentNames.map((name) => <th key={name} className="px-3 py-2 text-right font-medium">{name}</th>)}
              <th className="px-3 py-2 text-right font-medium">Total</th>
              <th className="px-3 py-2 text-center font-medium">Grade</th>
              <th className="px-5 py-2 text-right font-medium">Position</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {card.subjects.map((s) => (
              <tr key={s.subjectName}>
                <td className="px-5 py-2.5 font-medium">{s.subjectName}</td>
                {componentNames.map((name) => {
                  const component = s.components.find((c) => c.name === name);
                  return <td key={name} className="px-3 py-2.5 text-right tabular-nums">{component ? scoreText(component) : ""}</td>;
                })}
                <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{s.total ?? "0.00"}</td>
                <td className="px-3 py-2.5 text-center font-semibold">{s.grade ?? ""}</td>
                <td className="px-5 py-2.5 text-right tabular-nums">{s.position ? ordinal(s.position) : 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 border-t border-slate-100 px-5 py-4 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-medium text-muted-foreground">{labels.class.singular} teacher's comment</h3>
          <p className="mt-1 text-sm">{card.teacherComment ?? "No comment."}</p>
        </div>
        <div>
          <h3 className="text-xs font-medium text-muted-foreground">Principal's comment</h3>
          <p className="mt-1 text-sm">{card.principalComment ?? "No comment."}</p>
        </div>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-muted/40 px-5 py-3">
        <p className="text-xs text-muted-foreground">
          {card.gradeScale.map((b) => `${b.grade} from ${Number(b.minScore)}`).join(" · ")}
        </p>
        <button
          type="button"
          className={SECONDARY_BUTTON}
          disabled={one.isPending}
          onClick={() => one.mutate({ reportId: card.id, fileName: `Report card ${card.termName} ${card.academicYearName}.pdf` })}
        >
          {one.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          Download PDF
        </button>
      </footer>
    </article>
  );
};
