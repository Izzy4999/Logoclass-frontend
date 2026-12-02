import { Flag } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ASSESSMENT_KIND_LABEL, HELP_LEVEL_LABEL } from "@/lib/study-partner";
import { formatDateTime } from "@/lib/utils";
import type { StudentAsk } from "@/types/study-partner";

/** One student question with what the study partner said, flagged when it looked like set work. */
export function StudentAskItem({ ask }: { ask: StudentAsk }) {
  const about = ask.lesson?.title ?? ask.subject?.name ?? "";

  return (
    <li className={`rounded-xl border bg-white p-5 shadow-sm ${ask.flagged ? "border-warning/40" : "border-slate-200"}`}>
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">
          {ask.user.firstName} {ask.user.lastName}
        </span>
        {about && <span>· {about}</span>}
        <time dateTime={ask.createdAt}>· {formatDateTime(ask.createdAt)}</time>
        {ask.flagged && ask.matchKind && (
          <Badge tone="warning" className="ml-auto">
            <Flag className="h-3 w-3" aria-hidden />
            {ASSESSMENT_KIND_LABEL[ask.matchKind]}: {ask.matchTitle}
            {ask.helpLevel && ` · ${HELP_LEVEL_LABEL[ask.helpLevel]}`}
          </Badge>
        )}
      </div>
      <p className="mt-2 text-sm font-medium">{ask.question}</p>
      <details className="mt-2 text-sm text-muted-foreground">
        <summary className="cursor-pointer text-xs font-medium text-primary">What the study partner said</summary>
        <p className="mt-2 whitespace-pre-line leading-relaxed">{ask.answer}</p>
      </details>
    </li>
  );
}
