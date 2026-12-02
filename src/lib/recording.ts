import type { RecordingStatus } from "@/types/recording";

export const RECORDING_QUERY_KEY = (liveClassId: string) => ["live-class-recording", liveClassId] as const;

/** While the recording or its audio is still being prepared, check again at this pace. */
export const RECORDING_POLL_MS = 15_000;

export const RECORDING_IN_PROGRESS: readonly RecordingStatus[] = ["RECORDING", "PROCESSING"];

export const RECORDING_STATUS_TEXT: Record<RecordingStatus, string> = {
  RECORDING: "Recording in progress. The video appears here shortly after the class ends.",
  PROCESSING: "The video is ready to watch. The audio file is still being prepared.",
  READY: "The video and its audio file are ready.",
  FAILED: "This recording did not complete.",
};
