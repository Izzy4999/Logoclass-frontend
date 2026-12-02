import { SchoolLogo } from "@/components/school-identity/SchoolLogo";
import type { PublicSchool } from "@/types/school";

/** School logo and name for the ink shell. */
export const SchoolLockup = ({ school }: { school: PublicSchool }) => (
  <div className="flex items-center gap-3">
    <SchoolLogo name={school.name} logoUrl={school.logoUrl} className="h-11 w-11" />
    <span className="font-display text-[20px] font-semibold tracking-[-0.01em] text-white">{school.name}</span>
  </div>
);
