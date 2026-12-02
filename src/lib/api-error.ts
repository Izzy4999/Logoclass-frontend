import type { AxiosError } from "axios";

import { toast } from "@/lib/toast";
import type { ApiError } from "@/types/api";

const FALLBACK_MESSAGE = "Please try again.";

/** Shows a server error as a toast: the action that failed, then the server's message. */
export const toastApiError = (title: string) => (error: AxiosError<ApiError>): void => {
  toast.error(title, error.response?.data?.message ?? FALLBACK_MESSAGE);
};

/** The server's message for a failed request, for inline notices on a page that could not load. */
export const apiErrorMessage = (error: unknown, fallback: string): string =>
  (error as AxiosError<ApiError> | null)?.response?.data?.message ?? fallback;
