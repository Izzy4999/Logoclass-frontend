import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";

interface ExamBlockedPanelProps {
  title: string;
  description: string;
  action?: ReactNode;
}

/** A full stop in the exam flow: submitted, taken over elsewhere, or not available. */
export const ExamBlockedPanel = ({ title, description, action }: ExamBlockedPanelProps) => (
  <Panel className="mx-auto max-w-lg pb-6">
    <PanelHeader title={title} description={description} />
    <div className="mt-5 flex justify-end gap-2 px-5 sm:px-6">
      <Button variant="secondary" asChild>
        <Link to="/exams">Back to exams</Link>
      </Button>
      {action}
    </div>
  </Panel>
);
