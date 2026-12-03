import apiClient from "./client";
import { uploadFile as upload, type OnUploadProgress as OnProgress } from "./upload";
import type { ImportCheck, ImportKind, ImportResult } from "@/types/import";

export const importsApi = {
  check: (kind: ImportKind, file: File) => upload<ImportCheck>(`/imports/${kind}/check`, file),

  run: (kind: ImportKind, file: File, onUploadProgress: OnProgress) =>
    upload<ImportResult>(`/imports/${kind}`, file, onUploadProgress),

  /** An Excel template whose dropdowns hold this school's own classes, roles, levels and staff. */
  template: (kind: ImportKind) => apiClient.get<Blob>(`/imports/${kind}/template`, { responseType: "blob" }),
};
