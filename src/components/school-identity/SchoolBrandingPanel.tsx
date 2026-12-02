import { SchoolBrandingForm } from "@/components/school-identity/SchoolBrandingForm";
import { Skeleton } from "@/components/ui/Skeleton";
import { useSchoolBranding } from "@/hooks/useSchoolBranding";
import { CARD } from "@/lib/form-styles";

/** School admin: where pupils sign in, and how the school's sign-in page looks. */
export const SchoolBrandingPanel = () => {
  const { school } = useSchoolBranding();

  return (
    <section aria-labelledby="branding-heading" className={`${CARD} p-6`}>
      <h2 id="branding-heading" className="font-display text-lg font-semibold">Sign-in page</h2>
      <p className="mb-5 text-sm text-muted-foreground">Your school's address, code, logo and colours, as pupils see them.</p>
      {school.isLoading && <Skeleton className="h-64 w-full" />}
      {school.isError && (
        <p role="alert" className="text-sm text-destructive">
          We couldn't load your school's settings.{" "}
          <button type="button" onClick={() => void school.refetch()} className="underline underline-offset-4">Try again</button>
        </p>
      )}
      {school.data && <SchoolBrandingForm school={school.data} />}
    </section>
  );
};
