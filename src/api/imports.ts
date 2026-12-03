import apiClient from "./client";
import { uploadFile as upload, type OnUploadProgress as OnProgress } from "./upload";
import type { ImportCheck, ImportResult } from "@/types/import";

/** Paths come from importsPath, so the same calls serve a school and platform staff acting for one. */
export const importsApi = {
  check: (path: string, file: File) => upload<ImportCheck>(path, file),

  run: (path: string, file: File, onUploadProgress: OnProgress) => upload<ImportResult>(path, file, onUploadProgress),

  /** An Excel template whose dropdowns hold the school's own classes, roles, levels and staff. */
  template: (path: string) => apiClient.get<Blob>(path, { responseType: "blob" }),
};
