import { ArrowRight } from "lucide-react";

import { SchoolLockup } from "@/components/school-identity/SchoolLockup";
import { SchoolThemeScope } from "@/components/school-identity/SchoolThemeScope";
import type { PublicSchool } from "@/types/school";

/** A scaled-down sign-in page in the school's colours, drawn with the same theme rule the real page uses. */
export const SignInPreview = ({ school }: { school: PublicSchool }) => (
  <SchoolThemeScope colours={school}>
    <figure aria-label="Preview of your sign-in page" className="overflow-hidden rounded-lg border border-border shadow-panel">
      <div className="guilloche px-5 pb-12 pt-5">
        <SchoolLockup school={school} />
      </div>
      <div className="-mt-8 px-4 pb-5">
        <div className="rounded-lg bg-card p-4 shadow-panel">
          <p className="text-[12px] font-medium text-muted-foreground">Admission number</p>
          <div className="mt-1 h-8 rounded-md border border-input" />
          <p className="mt-3 text-[12px] font-medium text-muted-foreground">Password</p>
          <div className="mt-1 h-8 rounded-md border border-input" />
          <span className="mt-4 flex h-9 items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground shadow-button">
            Sign in <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </figure>
  </SchoolThemeScope>
);
