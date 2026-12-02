import { Download, GraduationCap, RefreshCw } from "lucide-react";

import { StudyPackFlashcards } from "@/components/ai/study-pack/StudyPackFlashcards";
import { StudyPackQuiz } from "@/components/ai/study-pack/StudyPackQuiz";
import { StudyPackTranscript } from "@/components/ai/study-pack/StudyPackTranscript";
import EmptyState from "@/components/shared/EmptyState";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useStudyPack } from "@/hooks/useStudyPack";
import { useStudyPackActions } from "@/hooks/useStudyPackActions";
import { STUDY_PACK_FAILURE_TEXT, STUDY_PACK_STATUS_TEXT } from "@/lib/study-pack";
import { formatDateTime } from "@/lib/utils";
import type { StudyPackStatus } from "@/types/study-pack";

const TONE = { PENDING: "warning", READY: "success", FAILED: "danger" } as const satisfies Record<StudyPackStatus, string>;

/** The lesson's study pack: summary, key points, flashcards, practice quiz and transcript, downloadable as one file. */
export function StudyPackPanel({ lessonId, lessonTitle }: { lessonId: string; lessonTitle: string }) {
  const { can } = useAuth();
  const canManage = can("MANAGE_LESSONS");
  const { data, isLoading, isError } = useStudyPack(lessonId);
  const { requestNew, download } = useStudyPackActions(lessonId, lessonTitle);
  const pack = data?.pack;

  return (
    <section aria-labelledby="study-pack-heading" className="rounded-xl border border-slate-200 bg-white shadow-sm p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="study-pack-heading" className="text-base font-semibold flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-primary" aria-hidden />
            Study pack
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Written by AI from this lesson's recorded classes and the materials teachers let it read.
            {data?.generatedAt && ` Made ${formatDateTime(data.generatedAt)}.`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {data?.status && (
            <Badge tone={TONE[data.status]} dot={data.status === "READY" ? "filled" : "hollow"}>
              {STUDY_PACK_STATUS_TEXT[data.status]}
            </Badge>
          )}
          {pack && (
            <Button variant="secondary" size="sm" onClick={() => download.mutate()} disabled={download.isPending}>
              <Download aria-hidden />
              Download
            </Button>
          )}
          {canManage && data && data.status !== "PENDING" && (
            <Button variant="ghost" size="sm" onClick={() => requestNew.mutate()} disabled={requestNew.isPending}>
              <RefreshCw aria-hidden />
              {pack ? "Write a new pack" : "Write the pack"}
            </Button>
          )}
        </div>
      </div>

      {data?.failureReason && data.status !== "READY" && (
        <p className="mt-3 rounded-md bg-warning/10 px-3 py-2 text-sm text-warning" role="status">
          {STUDY_PACK_FAILURE_TEXT[data.failureReason] ?? "The pack could not be written."}
        </p>
      )}

      {isLoading && <Skeleton className="mt-4 h-40 w-full" />}
      {isError && <EmptyState title="Could not load the study pack" description="Try again in a moment." />}
      {data && !pack && (
        <EmptyState
          className="mt-4"
          title={data.status === "PENDING" ? "The study pack is being written" : "No study pack yet"}
          description={
            data.status === "PENDING"
              ? "This takes a few minutes. The page updates on its own."
              : "It is written once a recorded class or an AI-enabled material has been read."
          }
        />
      )}

      {pack && (
        <div className="mt-5 space-y-6">
          <div>
            <h3 className="text-sm font-semibold">Summary</h3>
            <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed">{pack.summary}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Key points</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-primary">
              {pack.keyPoints.map((point, i) => (
                <li key={`${i}-${point}`}>{point}</li>
              ))}
            </ul>
          </div>
          <StudyPackFlashcards cards={pack.flashcards} />
          <StudyPackQuiz questions={pack.quiz} />
        </div>
      )}

      {data && (
        <div className="mt-6 border-t border-slate-100 pt-5">
          <StudyPackTranscript transcripts={data.transcripts} />
        </div>
      )}
    </section>
  );
}
