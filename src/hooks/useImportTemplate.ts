import { useMutation } from "@tanstack/react-query";

import { importsApi } from "@/api/imports";
import { toastApiError } from "@/lib/api-error";
import { saveBlob } from "@/lib/download";
import { templateFileName } from "@/lib/imports";
import type { ImportKind } from "@/types/import";

/** Fetched fresh each time so the dropdowns include whatever the school added since the last download. */
export const useImportTemplate = (kind: ImportKind) =>
  useMutation({
    mutationFn: async () => saveBlob((await importsApi.template(kind)).data, templateFileName(kind)),
    onError: toastApiError("Could not download the template"),
  });
