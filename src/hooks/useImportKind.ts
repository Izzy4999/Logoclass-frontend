import { useSearchParams } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import { FEATURE, userHasFeature } from "@/lib/features";
import { IMPORT_KIND_ORDER, IMPORT_KINDS } from "@/lib/imports";
import type { ImportKind } from "@/types/import";

const KIND_PARAM = "kind";

/** The chosen kind lives in the URL; each kind needs its permission, and guardians the parent portal. */
export const useImportKind = () => {
  const { user, can } = useAuth();
  const [params, setParams] = useSearchParams();
  const kinds = IMPORT_KIND_ORDER.filter(
    (kind) => can(IMPORT_KINDS[kind].permission) && (kind !== "guardians" || userHasFeature(user, FEATURE.PARENT_PORTAL)),
  );
  const requested = params.get(KIND_PARAM);
  const kind = kinds.find((k) => k === requested) ?? kinds[0];
  const setKind = (next: ImportKind): void => setParams({ [KIND_PARAM]: next }, { replace: true });
  return { kinds, kind, setKind };
};
