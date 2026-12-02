import { useLocation } from "react-router-dom";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import { PlatformSignIn } from "@/components/school-identity/PlatformSignIn";
import { SchoolSignIn } from "@/components/school-identity/SchoolSignIn";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useSignInSchool } from "@/hooks/useSignInSchool";

const Login = () => {
  const location = useLocation();
  const successMessage = (location.state as { message?: string } | null)?.message;
  const { school, source, isLoading, isError, retry } = useSignInSchool();

  return (
    <div>
      {successMessage && (
        <p role="status" className="mb-6 flex items-start gap-2 rounded-lg bg-success/10 px-3 py-2.5 text-sm text-success">
          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {successMessage}
        </p>
      )}

      {isLoading && (
        <div aria-busy="true" aria-label="Loading sign-in" className="space-y-4">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-56" />
          <Skeleton className="mt-6 h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>
      )}

      {!isLoading && isError && (
        <div role="alert" className="mb-6 flex items-start gap-3 rounded-lg bg-destructive/10 px-3 py-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <div className="flex-1">
            <p className="font-medium">We couldn't load your school's sign-in.</p>
            <Button variant="ghost" size="sm" className="-ml-3 mt-1 text-destructive" onClick={retry}>
              Try again
            </Button>
          </div>
        </div>
      )}

      {!isLoading && (school ? <SchoolSignIn school={school} source={source} /> : <PlatformSignIn />)}
    </div>
  );
};

export default Login;
