import { useContext } from "react";

import { SetupTargetContext } from "@/lib/setup-target-context";
import type { SetupTarget } from "@/lib/setup-target";

export const useSetupTarget = (): SetupTarget => useContext(SetupTargetContext);
