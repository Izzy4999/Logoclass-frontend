import { useMutation } from "@tanstack/react-query";

import { importsApi } from "@/api/imports";
import { toastApiError } from "@/lib/api-error";
import { saveBlob } from "@/lib/download";
import { templateFileName } from "@/lib/imports";
import { importsPath } from "@/lib/setup-target";
import { useSetupTarget } from "@/hooks/useSetupTarget";
import type { ImportKind } from "@/types/import";

/** Fetched fresh each time so the dropdowns include whatever the school added since the last download. */
export const useImportTemplate = (kind: ImportKind) => {
  const target = useSetupTarget();
  return useMutation({
    mutationFn: async () =>
      saveBlob((await importsApi.template(importsPath(target, kind, "/template"))).data, templateFileName(kind)),
    onError: toastApiError("Could not download the template"),
  });
};
