import type { ReactNode } from "react";
import { Lock } from "lucide-react";

import { Panel } from "@/components/ui/Panel";
import { formatMinor } from "@/lib/money";
import type { ReportCard } from "@/types/result";

interface FeeLockedReportCardProps {
  card: ReportCard;
  /** Where to pay: the student's fees page or the parent's fees tab. */
  payAction: ReactNode;
}

/** A published card the school holds back until the term's fees are paid. Its results never reach the browser. */
export const FeeLockedReportCard = ({ card, payAction }: FeeLockedReportCardProps) => (
  <Panel className="px-5 py-6 sm:px-6">
    <div className="flex items-start gap-4">
      <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-full border-[1.5px] border-dashed border-muted-foreground/60">
        <Lock className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-lg font-semibold">
          {card.termName} report card · {card.academicYearName}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {card.student.firstName}'s report card for {card.className} is published. {card.feeLock && (
            <>The school opens it once this term's fees are paid; <span className="font-semibold text-foreground tabular-nums">{formatMinor(card.feeLock.balanceMinor, card.feeLock.currency)}</span> is still owed.</>
          )} If you think this is wrong, contact the school's bursar.
        </p>
        <div className="mt-4">{payAction}</div>
      </div>
    </div>
  </Panel>
);
