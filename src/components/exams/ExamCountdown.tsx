import { Clock } from "lucide-react";

import { COUNTDOWN_URGENT_SECONDS } from "@/lib/exam-monitoring";
import { formatCountdown } from "@/lib/exam-session";
import { cn } from "@/lib/utils";

/** Time left by the server's clock; the server refuses answers after the deadline whatever this shows. */
export const ExamCountdown = ({ remainingMs }: { remainingMs: number }) => {
  const urgent = remainingMs <= COUNTDOWN_URGENT_SECONDS * 1000;
  return (
    <div
      role="timer"
      aria-label="Time left"
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-lg font-semibold tabular-nums",
        urgent ? "border-destructive/40 bg-destructive/10 text-destructive" : "border-border bg-card",
      )}
    >
      <Clock className="h-4 w-4" aria-hidden="true" />
      {formatCountdown(remainingMs)}
    </div>
  );
};
