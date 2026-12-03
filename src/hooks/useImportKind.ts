import { useSearchParams } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import { useSetupTarget } from "@/hooks/useSetupTarget";
import { FEATURE, userHasFeature } from "@/lib/features";
import { IMPORT_KIND_ORDER, IMPORT_KINDS } from "@/lib/imports";
import type { ImportKind } from "@/types/import";

const KIND_PARAM = "kind";

/** The chosen kind lives in the URL; each kind needs its permission, and guardians the parent portal. */
export const useImportKind = () => {
  const { user, can } = useAuth();
  const { tenantId } = useSetupTarget();
  const [params, setParams] = useSearchParams();
  const kinds = IMPORT_KIND_ORDER.filter(
    // Platform staff act for the school: the API checks their platform role and the school's parent portal.
    (kind) =>
      tenantId !== null ||
      (can(IMPORT_KINDS[kind].permission) && (kind !== "guardians" || userHasFeature(user, FEATURE.PARENT_PORTAL))),
  );
  const requested = params.get(KIND_PARAM);
  const kind = kinds.find((k) => k === requested) ?? kinds[0];
  const setKind = (next: ImportKind): void =>
    setParams(
      (current) => {
        const updated = new URLSearchParams(current);
        updated.set(KIND_PARAM, next);
        return updated;
      },
      { replace: true },
    );
  return { kinds, kind, setKind };
};
