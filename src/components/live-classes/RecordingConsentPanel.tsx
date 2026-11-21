import { Loader2, Video } from "lucide-react";

import { useRecordingConsent } from "@/hooks/useRecordingConsent";
import { formatDateTime } from "@/lib/utils";

/** School-level consent switch: classes are recorded only while it is on and the plan includes recording. */
export function RecordingConsentPanel({ consentAt }: { consentAt: string | null }) {
  const consent = useRecordingConsent();
  const isOn = consentAt !== null;

  return (
    <section aria-labelledby="recording-consent-heading" className="mt-6 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-start gap-4">
        <span className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary">
          <Video className="h-4 w-4" aria-hidden />
        </span>
        <div className="flex-1">
          <h2 id="recording-consent-heading" className="text-sm font-semibold">Class recording consent</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Turn this on to confirm the school holds parents' consent to record live classes. Recorded classes can be
            replayed by students, and their audio prepares the AI study tools.
          </p>
          {isOn && (
            <p className="mt-2 text-xs text-muted-foreground">Confirmed {formatDateTime(consentAt)}</p>
          )}
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={isOn}
          aria-labelledby="recording-consent-heading"
          disabled={consent.isPending}
          onClick={() => consent.mutate(!isOn)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-50 ${
            isOn ? "bg-primary" : "bg-slate-300"
          }`}
        >
          {consent.isPending ? (
            <Loader2 className="mx-auto h-3.5 w-3.5 animate-spin text-white" aria-hidden />
          ) : (
            <span
              className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${isOn ? "translate-x-5" : "translate-x-0.5"}`}
            />
          )}
        </button>
      </div>
    </section>
  );
}
