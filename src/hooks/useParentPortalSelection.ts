import { useSearchParams } from "react-router-dom";

import { DEFAULT_PORTAL_TAB, PORTAL_PARAM, PORTAL_TABS } from "@/lib/guardians";
import type { ParentChild, PortalTab } from "@/types/guardian";

const isPortalTab = (value: string | null): value is PortalTab =>
  PORTAL_TABS.some((tab) => tab.key === value);

/** The chosen child and tab live in the URL; an unknown child falls back to the first one. */
export const useParentPortalSelection = (children: ParentChild[]) => {
  const [params, setParams] = useSearchParams();
  const requested = params.get(PORTAL_PARAM.CHILD);
  const child = children.find((c) => c.studentId === requested) ?? children[0] ?? null;
  const tabParam = params.get(PORTAL_PARAM.TAB);
  const tab: PortalTab = isPortalTab(tabParam) ? tabParam : DEFAULT_PORTAL_TAB;

  const select = (next: { child?: string; tab?: PortalTab }): void =>
    setParams(
      (current) => {
        const updated = new URLSearchParams(current);
        if (next.child) updated.set(PORTAL_PARAM.CHILD, next.child);
        if (next.tab) updated.set(PORTAL_PARAM.TAB, next.tab);
        return updated;
      },
      { replace: true },
    );

  return { child, tab, select };
};
