import { Outlet } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import { BrandLockup } from "@/components/layout/BrandLockup";
import { PlatformShellPanel } from "@/components/layout/PlatformShellPanel";
import { SchoolLockup } from "@/components/school-identity/SchoolLockup";
import { SchoolShellPanel } from "@/components/school-identity/SchoolShellPanel";
import { SchoolThemeScope } from "@/components/school-identity/SchoolThemeScope";
import { useSignInSchool } from "@/hooks/useSignInSchool";

const ENTER_EASE = [0.16, 1, 0.3, 1] as const;

export const AuthLayout = () => {
  const reduceMotion = useReducedMotion();
  // A school's subdomain, or the school remembered on this device, brands the page; otherwise it is the platform's.
  const { school } = useSignInSchool();

  return (
    <SchoolThemeScope colours={school}>
      <div className="flex min-h-dvh bg-background">
        <aside className="guilloche relative hidden flex-col justify-between overflow-hidden px-12 py-12 lg:flex lg:w-[44%] xl:px-16">
          {school ? <SchoolShellPanel school={school} /> : <PlatformShellPanel />}
        </aside>

        <main className="flex flex-1 flex-col items-center px-4 pb-10 sm:px-8 lg:justify-center lg:py-10">
          <div className="guilloche -mx-4 mb-[-56px] flex w-[calc(100%+2rem)] justify-center px-4 pb-[88px] pt-8 sm:-mx-8 sm:w-[calc(100%+4rem)] lg:hidden">
            {school ? <SchoolLockup school={school} /> : <BrandLockup />}
          </div>
          <motion.div
            className="w-full max-w-[420px] rounded-panel bg-card p-7 shadow-panel sm:p-9"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: ENTER_EASE }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </SchoolThemeScope>
  );
};
