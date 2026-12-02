import InfiniteSelect from "@/components/shared/InfiniteSelect";
import { usersApi } from "@/api/users";
import type { User } from "@/types/user";

const STUDENT_ROLE = "Student";
const SEARCH_PAGE_SIZE = 20;

interface StudentSearchSelectProps {
  value: string;
  onChange: (studentId: string) => void;
}

export const StudentSearchSelect = ({ value, onChange }: StudentSearchSelectProps) => (
  <InfiniteSelect<User>
    value={value}
    placeholder="Find a student…"
    queryKey={["academic-records", "student-search"]}
    fetcher={async ({ page, search }) =>
      (await usersApi.list({ page, limit: SEARCH_PAGE_SIZE, search: search || undefined, roleName: STUDENT_ROLE })).data
    }
    getLabel={(u) => `${u.firstName} ${u.lastName}`}
    getValue={(u) => u.id}
    getSublabel={(u) => u.admissionNumber ?? u.email}
    onChange={(id) => onChange(id)}
    className="w-72"
  />
);
