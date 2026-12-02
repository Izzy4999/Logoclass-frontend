import { useCallback, useEffect, useState } from "react";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useExamIntegrityEvents } from "@/hooks/useExamIntegrityEvents";
import { useExamSession } from "@/hooks/useExamSession";
import { useMyExams } from "@/hooks/useMyExams";
import { useServerCountdown } from "@/hooks/useServerCountdown";
import { AUTOSAVE_DEBOUNCE_MS } from "@/lib/exam-monitoring";
import { requestFullscreen } from "@/lib/fullscreen";

type Answers = Record<string, string>;

/** Everything the exam room does: start, answer with autosave, report browser signals, count down, submit. */
export const useExamRoom = (examId: string) => {
  const exams = useMyExams();
  const exam = exams.data?.find((e) => e.id === examId) ?? null;
  const room = useExamSession(examId);
  const attempt = room.session.data ?? null;
  const isOpen = attempt?.status === "IN_PROGRESS" && !!attempt.sessionToken;

  const [answers, setAnswers] = useState<Answers | null>(null);
  const [index, setIndex] = useState(0);
  const current = answers ?? attempt?.answers ?? {};
  const debounced = useDebouncedValue(answers, AUTOSAVE_DEBOUNCE_MS);
  const { mutate: saveAnswers } = room.save;

  useEffect(() => {
    if (debounced && isOpen && !room.replaced) saveAnswers(debounced);
  }, [debounced, isOpen, room.replaced, saveAnswers]);

  useExamIntegrityEvents(examId, room.token, isOpen && !!attempt?.monitored && !room.replaced, () =>
    room.setReplaced(true),
  );

  const { mutate: submitAnswers } = room.submit;
  const submit = useCallback(() => submitAnswers(answers ?? attempt?.answers ?? {}), [submitAnswers, answers, attempt]);
  const remaining = useServerCountdown(
    isOpen ? attempt.deadlineAt : null,
    attempt?.serverTime ?? null,
    submit,
  );

  const start = (): void => {
    if (exam?.monitored) requestFullscreen();
    room.begin();
  };
  const takeOver = (): void => {
    if (attempt?.monitored) requestFullscreen();
    room.takeOver();
  };
  const answer = (questionId: string, value: string): void => setAnswers({ ...current, [questionId]: value });

  return {
    exam,
    isExamListLoading: exams.isLoading,
    started: room.started,
    session: room.session,
    attempt,
    isOpen,
    replaced: room.replaced,
    answers: current,
    index,
    setIndex,
    answer,
    remaining,
    start,
    takeOver,
    submit,
    isSubmitting: room.submit.isPending,
    isSaving: room.save.isPending,
  };
};
