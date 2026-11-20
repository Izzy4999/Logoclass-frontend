import { useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";

import { examsApi } from "@/api/exams";
import { CLIENT_EVENT, EXAM_ERROR } from "@/lib/exam-monitoring";
import { apiErrorCode } from "@/lib/exam-session";
import type { ClientExamEventType } from "@/types/exam";

const MOUSE_LEAVE_COOLDOWN_MS = 5_000;
const EVENT_RETRIES = 2;

/**
 * Reports fullscreen exits, tab switches and the mouse leaving the window while a monitored attempt
 * is open. Each event carries an ID made here, so a retried request is stored once.
 */
export const useExamIntegrityEvents = (
  examId: string,
  token: string | null,
  enabled: boolean,
  onSessionReplaced: () => void,
): void => {
  const lastMouseLeave = useRef(0);
  const record = useMutation({
    mutationFn: (event: { id: string; type: ClientExamEventType }) => examsApi.recordEvent(examId, token!, event),
    retry: (count, error) => apiErrorCode(error) === undefined && count < EVENT_RETRIES,
    onError: (error) => {
      if (apiErrorCode(error) === EXAM_ERROR.SESSION_REPLACED) onSessionReplaced();
    },
  });
  const { mutate } = record;

  useEffect(() => {
    if (!enabled || !token) return;
    const send = (type: ClientExamEventType): void => mutate({ id: crypto.randomUUID(), type });
    const onFullscreen = (): void => {
      if (!document.fullscreenElement) send(CLIENT_EVENT.FULLSCREEN_EXIT);
    };
    const onVisibility = (): void => {
      if (document.visibilityState === "hidden") send(CLIENT_EVENT.TAB_HIDDEN);
    };
    const onMouseLeave = (): void => {
      const now = Date.now();
      if (now - lastMouseLeave.current < MOUSE_LEAVE_COOLDOWN_MS) return;
      lastMouseLeave.current = now;
      send(CLIENT_EVENT.MOUSE_LEFT_WINDOW);
    };
    document.addEventListener("fullscreenchange", onFullscreen);
    document.addEventListener("visibilitychange", onVisibility);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreen);
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled, token, mutate]);
};
