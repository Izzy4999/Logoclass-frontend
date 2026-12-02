import { useState } from "react";
import { useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Maximize, Send } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { ExamBlockedPanel } from "@/components/exams/ExamBlockedPanel";
import { ExamCountdown } from "@/components/exams/ExamCountdown";
import { ExamMonitoringNotice } from "@/components/exams/ExamMonitoringNotice";
import { ExamQuestionView } from "@/components/exams/ExamQuestionView";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { useExamRoom } from "@/hooks/useExamRoom";
import { useIsFullscreen } from "@/hooks/useIsFullscreen";
import { requestFullscreen } from "@/lib/fullscreen";

const ExamRoom = () => {
  const { id = "" } = useParams<{ id: string }>();
  const room = useExamRoom(id);
  const isFullscreen = useIsFullscreen();
  const [confirming, setConfirming] = useState(false);

  if (room.isExamListLoading || room.session.isLoading) return <LoadingSpinner />;
  if (room.session.isError) {
    return <ExamBlockedPanel title="This exam cannot be opened" description="It may not be open yet, or you are not invited to it." />;
  }
  if (!room.started) {
    if (!room.exam) return <ExamBlockedPanel title="Exam not found" description="You are not invited to this exam." />;
    if (room.exam.status !== "LIVE" && room.exam.attemptStatus === null) {
      return <ExamBlockedPanel title={room.exam.title} description="This exam is not open yet. Come back when your teacher opens it." />;
    }
    return (
      <div className="py-6">
        <ExamMonitoringNotice exam={room.exam} isStarting={room.session.isFetching} onStart={room.start} />
      </div>
    );
  }
  if (room.replaced) {
    return (
      <ExamBlockedPanel
        title="This exam is open somewhere else"
        description="It was opened in another tab or on another device, which took it over. That was recorded. You can continue here instead; that switch is recorded too."
        action={<Button onClick={room.takeOver}>Continue here</Button>}
      />
    );
  }
  const attempt = room.attempt;
  if (!attempt || !room.isOpen) {
    return <ExamBlockedPanel title="Exam submitted" description="Your answers have been handed in. Your teacher will release the results." />;
  }

  const questions = attempt.questions;
  const question = questions[room.index];
  const answered = questions.filter((q) => room.answers[q.id]).length;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {answered} of {questions.length} answered · {room.isSaving ? "Saving…" : "Saved"}
        </p>
        {room.remaining !== null && <ExamCountdown remainingMs={room.remaining} />}
      </div>

      {attempt.monitored && !isFullscreen && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-warning">
          You are not in fullscreen. Leaving fullscreen is recorded for your teacher.
          <Button size="sm" variant="secondary" onClick={requestFullscreen}>
            <Maximize aria-hidden="true" /> Return to fullscreen
          </Button>
        </div>
      )}

      <Panel className="p-5 sm:p-6">
        {question && (
          <ExamQuestionView
            question={question}
            position={room.index + 1}
            total={questions.length}
            value={room.answers[question.id] ?? ""}
            onChange={(value) => room.answer(question.id, value)}
          />
        )}
      </Panel>

      <div className="flex items-center justify-between gap-2">
        <Button variant="secondary" disabled={room.index === 0} onClick={() => room.setIndex(room.index - 1)}>
          <ChevronLeft aria-hidden="true" /> Previous
        </Button>
        {room.index < questions.length - 1 ? (
          <Button variant="secondary" onClick={() => room.setIndex(room.index + 1)}>
            Next <ChevronRight aria-hidden="true" />
          </Button>
        ) : (
          <Button onClick={() => setConfirming(true)} disabled={room.isSubmitting}>
            <Send aria-hidden="true" /> Submit
          </Button>
        )}
      </div>

      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          room.submit();
        }}
        loading={room.isSubmitting}
        title="Submit your exam?"
        message={`You have answered ${answered} of ${questions.length} questions. You cannot change your answers after submitting.`}
        confirmLabel="Submit"
      />
    </div>
  );
};

export default ExamRoom;
