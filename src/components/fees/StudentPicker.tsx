import { X } from "lucide-react";

import InfiniteSelect from "@/components/shared/InfiniteSelect";
import { useClassOptions } from "@/hooks/useClassOptions";
import { useClassStudents } from "@/hooks/useClassStudents";
import { usersApi } from "@/api/users";
import { inputClass } from "@/lib/form-styles";
import type { User } from "@/types/user";

export interface PickedStudent {
  id: string;
  firstName: string;
  lastName: string;
}

interface StudentPickerProps {
  value: PickedStudent[];
  onChange: (students: PickedStudent[]) => void;
  hasError: boolean;
}

const STUDENT_ROLE = "Student";
const SEARCH_PAGE_SIZE = 20;

const merge = (current: PickedStudent[], added: PickedStudent[]): PickedStudent[] => [
  ...current,
  ...added.filter((s) => !current.some((c) => c.id === s.id)),
];

/** Add students one at a time by search, or a whole class at once. */
export const StudentPicker = ({ value, onChange, hasError }: StudentPickerProps) => {
  const { data: classes = [] } = useClassOptions();
  const classStudents = useClassStudents();

  return (
    <div className="space-y-2">
      <div className="grid gap-2 sm:grid-cols-2">
        <InfiniteSelect<User>
          value=""
          placeholder="Add a student…"
          queryKey={["fees", "student-search"]}
          fetcher={async ({ page, search }) =>
            (await usersApi.list({ page, limit: SEARCH_PAGE_SIZE, search: search || undefined, roleName: STUDENT_ROLE })).data
          }
          getLabel={(u) => `${u.firstName} ${u.lastName}`}
          getValue={(u) => u.id}
          getSublabel={(u) => u.email}
          onChange={(_id, user) => user && onChange(merge(value, [user]))}
        />
        <select
          value=""
          aria-label="Add a whole class"
          className={inputClass(false)}
          disabled={classStudents.isPending}
          onChange={(e) => e.target.value && classStudents.mutate(e.target.value, { onSuccess: (students) => onChange(merge(value, students)) })}
        >
          <option value="">Add a whole class…</option>
          {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div className={hasError ? "rounded-lg border border-destructive p-2" : "rounded-lg border border-border p-2"}>
        {value.length === 0 ? (
          <p className="px-1 py-1 text-sm text-muted-foreground">No students chosen yet.</p>
        ) : (
          <ul className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto">
            {value.map((student) => (
              <li key={student.id} className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                {student.firstName} {student.lastName}
                <button type="button" aria-label={`Remove ${student.firstName}`} onClick={() => onChange(value.filter((s) => s.id !== student.id))}>
                  <X className="h-3 w-3" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="text-xs text-muted-foreground">{value.length} student{value.length === 1 ? "" : "s"} chosen.</p>
    </div>
  );
};
