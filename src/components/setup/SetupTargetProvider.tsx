import type { ReactNode } from "react";

import { SetupTargetContext } from "@/lib/setup-target-context";

/** Points every setup and import screen below it at one school, so none of them takes a school id prop. */
export const SetupTargetProvider = ({ tenantId, children }: { tenantId: string; children: ReactNode }) => (
  <SetupTargetContext.Provider value={{ tenantId }}>{children}</SetupTargetContext.Provider>
);
