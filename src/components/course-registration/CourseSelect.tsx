import { fetchSubjectsPage } from "@/api/academic";
import InfiniteSelect from "@/components/shared/InfiniteSelect";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";
import type { Subject } from "@/types/class";

interface CourseSelectProps {
  value: string;
  onChange: (subjectId: string) => void;
  placeholder: string;
}

export const CourseSelect = ({ value, onChange, placeholder }: CourseSelectProps) => (
  <InfiniteSelect<Subject>
    value={value}
    onChange={(id) => onChange(id)}
    placeholder={placeholder}
    queryKey={[...ACADEMIC_QUERY_KEY.SUBJECTS, "course-picker"]}
    fetcher={fetchSubjectsPage}
    getLabel={(subject) => (subject.code ? `${subject.code} · ${subject.name}` : subject.name)}
    getValue={(subject) => subject.id}
    getSublabel={(subject) =>
      subject.creditUnits === null ? "No credit units set" : `${subject.creditUnits} credit units`
    }
  />
);
