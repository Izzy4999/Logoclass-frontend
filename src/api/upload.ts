import type { AxiosProgressEvent } from "axios";

import apiClient from "./client";
import type { ApiResponse } from "@/types/api";

export type OnUploadProgress = (event: AxiosProgressEvent) => void;

/** Posts one file as the multipart field "file", the shape every upload endpoint reads. */
export const uploadFile = <T>(path: string, file: File, onUploadProgress?: OnUploadProgress) => {
  const body = new FormData();
  body.append("file", file);
  // Without this the client's JSON default would serialise the form instead of sending it.
  return apiClient.post<ApiResponse<T>>(path, body, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });
};
