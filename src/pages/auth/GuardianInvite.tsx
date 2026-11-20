import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { Skeleton } from "@/components/ui/Skeleton";
import { ExistingAccountInviteForm } from "@/components/parent/ExistingAccountInviteForm";
import { InviteNotice } from "@/components/parent/InviteNotice";
import { NewAccountInviteForm } from "@/components/parent/NewAccountInviteForm";
import { useAuth } from "@/hooks/useAuth";
import { useGuardianInvitePreview } from "@/hooks/useGuardianInvite";

const LOGIN_ROUTE = "/login";

const GuardianInvitePage = () => {
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const { isAuthenticated, logout } = useAuth();
  const { data: preview, isLoading, isError } = useGuardianInvitePreview(token);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const confirmed = (): void => {
    // Whoever is signed in here may not be this parent; the next sign-in should be theirs.
    if (isAuthenticated) logout();
    setIsConfirmed(true);
  };

  if (!token || isError) {
    return (
      <InviteNotice
        tone="error"
        title="This link cannot be used"
        body="It may have been used already or expired. Ask the school to add you again for a new link."
      />
    );
  }
  if (isLoading || !preview) return <Skeleton className="h-64 w-full" />;
  if (isConfirmed) {
    return (
      <div className="space-y-4">
        <InviteNotice tone="ok" title="Link confirmed" body={`You can now follow ${preview.studentFirstName} at ${preview.schoolName}.`} />
        <Link to={LOGIN_ROUTE} className="block text-center text-sm font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{preview.schoolName}</p>
        <h1 className="text-xl font-semibold">Confirm you are {preview.studentFirstName}&apos;s guardian</h1>
      </header>
      {preview.account === "NEW" && <NewAccountInviteForm token={token} preview={preview} onConfirmed={confirmed} />}
      {preview.account === "EXISTING" && <ExistingAccountInviteForm token={token} preview={preview} onConfirmed={confirmed} />}
      {preview.account === "UNAVAILABLE" && (
        <InviteNotice
          tone="error"
          title="This email belongs to a school account"
          body="Staff and pupil accounts stay with their own school. Ask the school to add you with a different email for your parent account."
        />
      )}
    </div>
  );
};

export default GuardianInvitePage;
