import { Link } from "react-router-dom";
import { Clock, FileText } from "lucide-react";

import { formatTimestamp } from "@/lib/ai-index";
import type { AskCitation } from "@/types/ask";

/** "[2] 1:35 · Plants class" linking to the recording, or "[3] Page 2 · handout.pdf". */
export function AskCitationLink({ citation }: { citation: AskCitation }) {
  const number = <span className="tabular-nums text-muted-foreground">[{citation.n}]</span>;
  if (citation.kind === "TRANSCRIPT" && citation.liveClassId) {
    return (
      <Link
        to={`/live-classes/${citation.liveClassId}/recording`}
        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
      >
        {number}
        <Clock className="h-3.5 w-3.5" aria-hidden />
        {citation.startSeconds !== null && (
          <span className="tabular-nums">{formatTimestamp(Math.floor(citation.startSeconds))}</span>
        )}
        <span className="text-muted-foreground">· {citation.title}</span>
      </Link>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 font-medium">
      {number}
      <FileText className="h-3.5 w-3.5" aria-hidden />
      {citation.page !== null && <span className="tabular-nums">Page {citation.page}</span>}
      <span className="text-muted-foreground">· {citation.title}</span>
    </span>
  );
}
