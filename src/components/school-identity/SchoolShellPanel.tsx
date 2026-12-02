import { BrandLockup } from "@/components/layout/BrandLockup";
import { SchoolLockup } from "@/components/school-identity/SchoolLockup";
import type { PublicSchool } from "@/types/school";

/** The ink side panel on a school's sign-in page: the school leads, LogosClass signs off underneath. */
export const SchoolShellPanel = ({ school }: { school: PublicSchool }) => (
  <>
    <SchoolLockup school={school} />

    <div className="max-w-md">
      <h2 className="font-display text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
        Welcome back to {school.name}.
      </h2>
      <p className="mt-5 text-[15px] leading-relaxed text-ink-foreground">
        Your lessons, results, attendance and fees, kept by your school in one place.
      </p>
    </div>

    <div className="flex items-center gap-2 text-xs text-ink-muted">
      <span>Powered by</span>
      <BrandLockup showName={false} className="scale-[0.6] origin-left -mr-3" />
      <span className="font-display text-[13px] font-semibold text-ink-foreground">LogosClass</span>
    </div>
  </>
);
