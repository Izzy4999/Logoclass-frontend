import { Link } from "react-router-dom";

import { Panel, PanelHeader } from "@/components/ui/Panel";
import { StatusSeal } from "@/components/ui/StatusSeal";
import { RESULTS_ROUTE } from "@/lib/results";

interface ResultsStatusPanelProps {
  termName: string | undefined;
}

/**
 * The results API has no school-wide summary yet, so this panel explains the
 * approval marks and points to the results page instead of inventing rows.
 */
export const ResultsStatusPanel = ({ termName }: ResultsStatusPanelProps) => (
  <Panel className="flex flex-col">
    <PanelHeader
      title="Results"
      description={termName ? `${termName} score sheets` : "Score sheets for the current term"}
      action={<Link to={RESULTS_ROUTE.ENTRY} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">Open results</Link>}
    />
    <div className="flex flex-1 flex-col px-5 pb-6 pt-4 sm:px-6">
      <p className="max-w-prose text-sm text-muted-foreground">
        A class-by-class summary will show here once the results service reports approval across classes. Until then, open
        results to see each sheet.
      </p>
      <dl className="mt-5 grid gap-3 border-t border-border pt-5 text-sm sm:grid-cols-2">
        <div className="flex items-center gap-3">
          <StatusSeal state="sealed" label="Approved" />
          <div>
            <dt className="font-medium">Approved</dt>
            <dd className="text-xs text-muted-foreground">Checked and locked by the school</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusSeal state="pending" label="Awaiting approval" />
          <div>
            <dt className="font-medium">Awaiting approval</dt>
            <dd className="text-xs text-muted-foreground">Scores entered, not yet signed off</dd>
          </div>
        </div>
      </dl>
    </div>
  </Panel>
);
