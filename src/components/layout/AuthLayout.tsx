import { Outlet } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import { BrandLockup } from "@/components/layout/BrandLockup";

// What the product does today; no counts or claims we cannot evidence.
const CAPABILITIES = [
  "Lessons, live classes and recordings",
  "Assignments, quizzes and monitored exams",
  "Attendance, results and report cards",
  "Fees and Paystack payments for parents",
] as const;

const ENTER_EASE = [0.16, 1, 0.3, 1] as const;

export const AuthLayout = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex min-h-dvh bg-background">
      <aside className="guilloche relative hidden flex-col justify-between overflow-hidden px-12 py-12 lg:flex lg:w-[44%] xl:px-16">
        <BrandLockup />

        <div className="max-w-md">
          <h2 className="font-display text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
            The whole term, kept in one place.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink-foreground">
            Teaching and running the school, from the first lesson to the last receipt, for every class and every family.
          </p>
          <ul className="mt-10 border-t border-white/10">
            {CAPABILITIES.map((capability) => (
              <li key={capability} className="flex items-center gap-3 border-b border-white/10 py-3.5 text-sm text-ink-foreground">
                <span aria-hidden="true" className="h-px w-3 bg-ink-muted" />
                {capability}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-ink-muted">© {new Date().getFullYear()} LogosClass</p>
      </aside>

      <main className="flex flex-1 flex-col items-center px-4 pb-10 sm:px-8 lg:justify-center lg:py-10">
        <div className="guilloche -mx-4 mb-[-56px] flex w-[calc(100%+2rem)] justify-center px-4 pb-[88px] pt-8 sm:-mx-8 sm:w-[calc(100%+4rem)] lg:hidden">
          <BrandLockup />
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
  );
};
