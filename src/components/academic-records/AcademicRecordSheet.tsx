import { SemesterTable } from "@/components/academic-records/SemesterTable";
import { StandingBadge } from "@/components/academic-records/StandingBadge";
import { CARD } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { AcademicRecord } from "@/types/academic-records";

/** The academic record as a transcript reads: student, cumulative figures, then each semester's courses. */
export const AcademicRecordSheet = ({ record }: { record: AcademicRecord }) => (
  <article className={cn(CARD, "space-y-6 p-5")}>
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{record.school.name}</p>
        <h2 className="text-lg font-semibold">
          {record.student.firstName} {record.student.lastName}
        </h2>
        {record.student.admissionNumber && <p className="text-sm text-muted-foreground">{record.student.admissionNumber}</p>}
      </div>
      <dl className="flex gap-6 text-right">
        <div>
          <dt className="text-xs text-muted-foreground">CGPA</dt>
          <dd className="text-2xl font-semibold tabular-nums">{record.cgpa ?? "0.00"}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Credits earned</dt>
          <dd className="text-2xl font-semibold tabular-nums">
            {record.creditsEarned}
            <span className="text-sm font-normal text-muted-foreground">/{record.creditsAttempted}</span>
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Standing</dt>
          <dd className="pt-1.5">
            <StandingBadge standing={record.standing} />
          </dd>
        </div>
      </dl>
    </header>
    {record.semesters.map((semester) => (
      <SemesterTable key={semester.term.id} semester={semester} />
    ))}
    <p className="text-xs text-muted-foreground">
      GPA is the credit-weighted average of grade points. A CGPA below {record.minGoodStandingCgpa} is probation.
    </p>
  </article>
);
