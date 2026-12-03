import { useMutation } from "@tanstack/react-query";

import { enrollmentsApi } from "@/api/classes";
import type { PickedStudent } from "@/components/fees/StudentPicker";
import { toastApiError } from "@/lib/api-error";
import { OPTION_LIST_LIMIT } from "@/lib/academic";

interface LevelStudentsArgs {
  gradeLevelId: string;
  academicYearId: string;
}

// The enrolments endpoint caps a page at 100, and a university level can hold several hundred students.
const fetchAllLevelStudents = async ({ gradeLevelId, academicYearId }: LevelStudentsArgs): Promise<PickedStudent[]> => {
  const students: PickedStudent[] = [];
  for (let page = 1; ; page += 1) {
    const { data } = await enrollmentsApi.list({ gradeLevelId, academicYearId, status: "ENROLLED", page, limit: OPTION_LIST_LIMIT });
    students.push(...data.data.map((enrollment) => enrollment.student));
    if (page >= data.meta.totalPages) return students;
  }
};

/** Every student enrolled in one level this year, fetched when the bursar bills the whole level. */
export const useLevelStudents = () =>
  useMutation({
    mutationFn: fetchAllLevelStudents,
    onError: toastApiError("Could not load the level's students"),
  });
