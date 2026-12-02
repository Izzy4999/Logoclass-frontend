import { BrandLockup } from "@/components/layout/BrandLockup";

// What the product does today; no counts or claims we cannot evidence.
const CAPABILITIES = [
  "Lessons, live classes and recordings",
  "Assignments, quizzes and monitored exams",
  "Attendance, results and report cards",
  "Fees and Paystack payments for parents",
] as const;

/** The platform's own side panel on the neutral sign-in page. */
export const PlatformShellPanel = () => (
  <>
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
  </>
);
