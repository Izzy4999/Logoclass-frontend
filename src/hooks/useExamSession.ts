import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { examsApi } from "@/api/exams";
import { toastApiError } from "@/lib/api-error";
import { EXAM_ERROR, EXAM_QUERY_KEY } from "@/lib/exam-monitoring";
import { apiErrorCode, readSessionToken, storeSessionToken } from "@/lib/exam-session";
import { toast } from "@/lib/toast";

type Answers = Record<string, string>;

/**
 * The student's attempt as the server keeps it. Starting is explicit (after the notice); a tab that
 * already holds a token resumes on load. A refusal because another tab took over is surfaced as `replaced`.
 */
export const useExamSession = (examId: string) => {
  const qc = useQueryClient();
  const [started, setStarted] = useState(() => readSessionToken(examId) !== null);
  const [replaced, setReplaced] = useState(false);
  const sessionKey = EXAM_QUERY_KEY.session(examId);

  const session = useQuery({
    queryKey: sessionKey,
    queryFn: async () => {
      const res = await examsApi.startAttempt(examId, readSessionToken(examId));
      storeSessionToken(examId, res.data.data.sessionToken);
      return res.data.data;
    },
    enabled: started,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const token = session.data?.sessionToken ?? null;

  const handleRefusal = (title: string) => (error: Parameters<ReturnType<typeof toastApiError>>[0]): void => {
    const code = apiErrorCode(error);
    if (code === EXAM_ERROR.SESSION_REPLACED) {
      setReplaced(true);
      return;
    }
    if (code === EXAM_ERROR.DEADLINE_PASSED || code === EXAM_ERROR.ATTEMPT_CLOSED) {
      toast.info("Time is up", "Your saved answers were submitted.");
      void qc.invalidateQueries({ queryKey: sessionKey });
      return;
    }
    toastApiError(title)(error);
  };

  const save = useMutation({
    mutationFn: (answers: Answers) => examsApi.saveAnswers(examId, token!, answers),
    onError: handleRefusal("Your answers could not be saved"),
  });

  const submit = useMutation({
    mutationFn: (answers: Answers) => examsApi.submitAttempt(examId, token!, answers),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: sessionKey });
      void qc.invalidateQueries({ queryKey: EXAM_QUERY_KEY.MINE });
    },
    onError: handleRefusal("Your exam could not be submitted"),
  });

  const takeOver = (): void => {
    storeSessionToken(examId, null);
    setReplaced(false);
    void qc.invalidateQueries({ queryKey: sessionKey });
  };

  return { session, token, started, begin: () => setStarted(true), replaced, setReplaced, takeOver, save, submit };
};
