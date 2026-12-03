import type { AxiosProgressEvent } from "axios";

import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type { ImportCheck, ImportKind, ImportResult } from "@/types/import";

type OnProgress = (event: AxiosProgressEvent) => void;

const upload = <T>(path: string, file: File, onUploadProgress?: OnProgress) => {
  const body = new FormData();
  body.append("file", file);
  // Without this the client's JSON default would serialise the form instead of sending it.
  return apiClient.post<ApiResponse<T>>(path, body, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });
};

export const importsApi = {
  check: (kind: ImportKind, file: File) => upload<ImportCheck>(`/imports/${kind}/check`, file),

  run: (kind: ImportKind, file: File, onUploadProgress: OnProgress) =>
    upload<ImportResult>(`/imports/${kind}`, file, onUploadProgress),

  /** An Excel template whose dropdowns hold this school's own classes, roles, levels and staff. */
  template: (kind: ImportKind) => apiClient.get<Blob>(`/imports/${kind}/template`, { responseType: "blob" }),
};
