import { useState } from "react";
import { Link } from "react-router-dom";

import { EmailSignInForm } from "@/components/school-identity/EmailSignInForm";
import { SchoolPicker } from "@/components/school-identity/SchoolPicker";

/** The neutral page: pupils find their school first; staff, parents and platform admins can use email directly. */
export const PlatformSignIn = () => {
  const [isUsingEmail, setIsUsingEmail] = useState(false);

  return (
    <div>
      <h1 className="font-display text-[28px] font-semibold leading-tight tracking-[-0.015em]">Sign in</h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {isUsingEmail ? "Use the email and password your school gave you." : "Start by finding your school."}
      </p>

      <div className="mt-7">{isUsingEmail ? <EmailSignInForm /> : <SchoolPicker />}</div>

      <p className="mt-6 text-sm text-muted-foreground">
        {isUsingEmail ? "Signing in with an admission number? " : "Have an email login? "}
        <button
          type="button"
          onClick={() => setIsUsingEmail((using) => !using)}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {isUsingEmail ? "Find your school" : "Sign in with email"}
        </button>
      </p>

      <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
        Setting up a new school?{" "}
        <Link to="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
          Register your school
        </Link>
      </p>
    </div>
  );
};
