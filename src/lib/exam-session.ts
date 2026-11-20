import type { AxiosError } from "axios";

import { examSessionKey } from "@/lib/exam-monitoring";
import type { ApiError } from "@/types/api";

/** sessionStorage is per tab: a reload keeps the token, a new tab starts without one. */
export const readSessionToken = (examId: string): string | null => {
  try {
    return sessionStorage.getItem(examSessionKey(examId));
  } catch {
    return null;
  }
};

export const storeSessionToken = (examId: string, token: string | null): void => {
  try {
    if (token) sessionStorage.setItem(examSessionKey(examId), token);
    else sessionStorage.removeItem(examSessionKey(examId));
  } catch {
    // Storage blocked (private mode): the tab still works, but a reload takes the session over and is logged.
  }
};

export const apiErrorCode = (error: unknown): string | undefined =>
  (error as AxiosError<ApiError> | null)?.response?.data?.error;

/** Remaining milliseconds by the server's clock, from the offset measured when the session was read. */
export const remainingMs = (deadlineAt: string, clockOffsetMs: number, now: number): number =>
  Math.max(0, new Date(deadlineAt).getTime() - (now + clockOffsetMs));

export const formatCountdown = (ms: number): string => {
  const total = Math.ceil(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};
