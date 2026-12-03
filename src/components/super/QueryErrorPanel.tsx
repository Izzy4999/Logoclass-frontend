import { AlertCircle, RotateCw } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { apiErrorMessage } from "@/lib/api-error";

interface QueryErrorPanelProps {
  title: string;
  error: unknown;
  onRetry: () => void;
  /** Shown when the server sent no message. */
  fallback?: string;
}

const DEFAULT_FALLBACK = "The platform API did not answer. Nothing was changed.";

/** A read that failed: says nothing changed and offers a retry. */
export const QueryErrorPanel = ({ title, error, onRetry, fallback = DEFAULT_FALLBACK }: QueryErrorPanelProps) => (
  <Panel className="p-5" role="alert">
    <div className="flex items-start gap-3 text-destructive">
      <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-foreground">{apiErrorMessage(error, fallback)}</p>
        <Button size="sm" variant="secondary" className="mt-3" onClick={onRetry}>
          <RotateCw aria-hidden="true" />
          Try again
        </Button>
      </div>
    </div>
  </Panel>
);
