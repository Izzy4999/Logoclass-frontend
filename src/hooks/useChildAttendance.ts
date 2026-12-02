import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { parentPortalApi } from "@/api/guardians";
import { ATTENDANCE_PAGE_SIZE, GUARDIAN_QUERY_KEY } from "@/lib/guardians";

export const useChildAttendance = (studentId: string, page: number) =>
  useQuery({
    queryKey: GUARDIAN_QUERY_KEY.attendance(studentId, page),
    queryFn: () => parentPortalApi.attendance(studentId, { page, limit: ATTENDANCE_PAGE_SIZE }),
    select: (response) => response.data,
    placeholderData: keepPreviousData,
  });

export const useChildAttendanceSummary = (studentId: string) =>
  useQuery({
    queryKey: GUARDIAN_QUERY_KEY.attendanceSummary(studentId),
    queryFn: () => parentPortalApi.attendanceSummary(studentId),
    select: (response) => response.data.data,
  });
