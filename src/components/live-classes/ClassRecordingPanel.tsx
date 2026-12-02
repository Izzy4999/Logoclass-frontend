import { AlertCircle, Download, Loader2 } from "lucide-react";

import LoadingSpinner from "@/components/shared/LoadingSpinner";
import EmptyState from "@/components/shared/EmptyState";
import { useClassRecording } from "@/hooks/useClassRecording";
import { RECORDING_IN_PROGRESS, RECORDING_STATUS_TEXT } from "@/lib/recording";

const SECONDS_PER_MINUTE = 60;

const formatLength = (seconds: number): string =>
  `${Math.floor(seconds / SECONDS_PER_MINUTE)} min ${seconds % SECONDS_PER_MINUTE} s`;

export function ClassRecordingPanel({ liveClassId }: { liveClassId: string }) {
  const { data: recording, isLoading, isError, notRecorded } = useClassRecording(liveClassId);

  if (isLoading) return <LoadingSpinner />;
  if (notRecorded)
    return (
      <EmptyState
        title="This class was not recorded"
        description="Classes are recorded when the school's plan includes recording and the school has given consent."
      />
    );
  if (isError || !recording)
    return <EmptyState title="Could not load the recording" description="Try again in a moment." />;

  const inProgress = RECORDING_IN_PROGRESS.includes(recording.status);

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {recording.videoUrl ? (
        <video controls preload="metadata" src={recording.videoUrl} className="w-full aspect-video bg-black" />
      ) : (
        <div className="flex aspect-video items-center justify-center bg-slate-950 text-slate-300">
          {inProgress ? <Loader2 className="h-6 w-6 animate-spin" aria-label="Preparing" /> : <AlertCircle className="h-6 w-6" aria-hidden />}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 p-4 text-sm">
        <p className="flex-1 text-muted-foreground" role="status">
          {recording.failureReason ?? RECORDING_STATUS_TEXT[recording.status]}
        </p>
        {recording.durationSeconds !== null && (
          <span className="tabular-nums text-muted-foreground">{formatLength(recording.durationSeconds)}</span>
        )}
        {recording.audioUrl && (
          <a
            href={recording.audioUrl}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 font-medium hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <Download className="h-4 w-4" aria-hidden />
            Audio file
          </a>
        )}
      </div>
    </section>
  );
}
