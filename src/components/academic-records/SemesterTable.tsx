import { StandingBadge } from "@/components/academic-records/StandingBadge";
import type { RecordSemester } from "@/types/academic-records";

const ZERO = "0.00";

export const SemesterTable = ({ semester }: { semester: RecordSemester }) => (
  <section aria-label={`${semester.academicYear.name} ${semester.term.name}`} className="break-inside-avoid">
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2">
      <h3 className="text-sm font-semibold">
        {semester.academicYear.name} · {semester.term.name}
      </h3>
      <p className="text-xs text-muted-foreground tabular-nums">
        GPA <span className="font-semibold text-foreground">{semester.gpa ?? ZERO}</span> · CGPA{" "}
        <span className="font-semibold text-foreground">{semester.cgpa ?? ZERO}</span> · {semester.creditsEarned}/
        {semester.creditsAttempted} credits <StandingBadge standing={semester.standing} />
      </p>
    </div>
    <table className="mt-1 w-full text-sm">
      <thead>
        <tr className="text-left text-xs text-muted-foreground">
          <th className="py-1.5 font-medium">Course</th>
          <th className="py-1.5 font-medium text-right">Units</th>
          <th className="py-1.5 font-medium text-right">Total</th>
          <th className="py-1.5 font-medium text-right">Grade</th>
          <th className="py-1.5 font-medium text-right">Points</th>
        </tr>
      </thead>
      <tbody>
        {semester.courses.map((course) => (
          <tr key={course.subjectId} className={course.counted ? "" : "text-muted-foreground"}>
            <td className="py-1.5">
              {course.code && <span className="mr-1.5 font-mono text-xs">{course.code}</span>}
              {course.name}
              {!course.counted && <span className="ml-1.5 text-xs">(not in GPA)</span>}
            </td>
            <td className="py-1.5 text-right tabular-nums">{course.creditUnits ?? 0}</td>
            <td className="py-1.5 text-right tabular-nums">{course.total ?? ZERO}</td>
            <td className="py-1.5 text-right font-medium">{course.grade ?? ""}</td>
            <td className="py-1.5 text-right tabular-nums">{course.gradePoint ?? ZERO}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);
