import { BookOpenCheck } from "lucide-react";

import { CourseChoiceList } from "@/components/course-registration/CourseChoiceList";
import { TermSelect } from "@/components/course-registration/TermSelect";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useMyCourseRegistration } from "@/hooks/useMyCourseRegistration";
import { useSelectedTerm } from "@/hooks/useSelectedTerm";
import { apiErrorMessage } from "@/lib/api-error";
import { formatDateTime } from "@/lib/utils";
import type { CourseRegistration } from "@/types/course-registration";

const windowText = ({ term }: CourseRegistration): string => {
  if (!term.registrationOpensAt || !term.registrationClosesAt) return "Registration has not been scheduled yet.";
  const range = `${formatDateTime(term.registrationOpensAt)} to ${formatDateTime(term.registrationClosesAt)}`;
  return term.isOpen ? `Open until ${formatDateTime(term.registrationClosesAt)}.` : `Closed. The window is ${range}.`;
};

const CourseRegistrationPage = () => {
  const { terms, selected, select, isLoading: termsLoading } = useSelectedTerm();
  const registration = useMyCourseRegistration(selected?.id);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Course registration"
        description="Choose your courses for the semester. Required courses and carryovers are included for you."
        className="mb-0"
        action={selected && <TermSelect terms={terms} value={selected.id} onChange={select} />}
      />
      {(termsLoading || registration.isLoading) && <Skeleton className="h-80 w-full" />}
      {!termsLoading && !selected && (
        <EmptyState icon={BookOpenCheck} title="No semester set up" description="Your school has not set up this year's semesters yet." />
      )}
      {registration.isError && (
        <p className="text-sm text-destructive">{apiErrorMessage(registration.error, "Your registration could not be loaded. Please try again.")}</p>
      )}
      {registration.data && (
        <>
          <p className="text-sm text-muted-foreground">
            {registration.data.programme ? `${registration.data.programme.name}, ` : ""}
            {registration.data.gradeLevel.name}. {windowText(registration.data)}
          </p>
          {registration.data.courses.length === 0 ? (
            <EmptyState icon={BookOpenCheck} title="No courses offered" description="No courses are offered to you this semester yet." />
          ) : (
            <CourseChoiceList registration={registration.data} />
          )}
        </>
      )}
    </div>
  );
};

export default CourseRegistrationPage;
