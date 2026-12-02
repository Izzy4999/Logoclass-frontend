import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";

import { AdmissionSignInForm } from "@/components/school-identity/AdmissionSignInForm";
import { EmailSignInForm } from "@/components/school-identity/EmailSignInForm";
import { SchoolLogo } from "@/components/school-identity/SchoolLogo";
import { SignInMethodTabs } from "@/components/school-identity/SignInMethodTabs";
import type { SignInSchoolSource } from "@/hooks/useSignInSchool";
import { SIGN_IN_METHOD, type SignInMethod } from "@/lib/school-identity";
import { useSignInSchoolStore } from "@/stores/signInSchoolStore";
import type { PublicSchool } from "@/types/school";

interface SchoolSignInProps {
  school: PublicSchool;
  source: SignInSchoolSource;
}

/** Sign-in for one school: admission number for pupils, email for staff and parents. */
export const SchoolSignIn = ({ school, source }: SchoolSignInProps) => {
  const [method, setMethod] = useState<SignInMethod>(SIGN_IN_METHOD.ADMISSION);
  const forget = useSignInSchoolStore((state) => state.forget);

  return (
    <div>
      <div className="flex items-center gap-3">
        <SchoolLogo name={school.name} logoUrl={school.logoUrl} />
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-muted-foreground">Sign in to</p>
          <h1 className="truncate font-display text-[22px] font-semibold leading-tight tracking-[-0.015em]">{school.name}</h1>
        </div>
      </div>

      <div className="mt-7">
        <SignInMethodTabs value={method} onChange={setMethod} />
      </div>

      <div className="mt-6" role="tabpanel">
        {method === SIGN_IN_METHOD.ADMISSION ? (
          <AdmissionSignInForm key="admission" schoolSlug={school.slug} />
        ) : (
          <EmailSignInForm key="email" schoolSlug={school.slug} />
        )}
      </div>

      {source === "chosen" && (
        <button
          type="button"
          onClick={forget}
          className="mt-8 inline-flex items-center gap-2 border-t border-border pt-6 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          Not your school? Choose another
        </button>
      )}
    </div>
  );
};
