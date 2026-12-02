export type RecordingStatus = "RECORDING" | "PROCESSING" | "READY" | "FAILED";

export interface ClassRecording {
  id: string;
  liveClassId: string;
  status: RecordingStatus;
  durationSeconds: number | null;
  failureReason: string | null;
  /** Signed link, valid for one hour; set once the video is stored. */
  videoUrl: string | null;
  /** Signed link to the audio the AI uses; set when READY. */
  audioUrl: string | null;
  createdAt: string;
  updatedAt: string;
}
