import { createContext } from "react";

import { OWN_SCHOOL, type SetupTarget } from "@/lib/setup-target";

export const SetupTargetContext = createContext<SetupTarget>(OWN_SCHOOL);
