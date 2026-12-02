import { format } from "date-fns";

import type { CourseOfferingFilter } from "@/types/course-registration";

export const COURSE_REGISTRATION_ROUTE = {
  MINE: "/course-registration",
  SETUP: "/course-registration/setup",
} as const;

export const COURSE_REGISTRATION_QUERY_KEY = {
  ROOT: ["course-registration"] as const,
  mine: (termId: string) => ["course-registration", "me", termId] as const,
  offerings: (filter: CourseOfferingFilter) => ["course-registration", "offerings", filter] as const,
  PREREQUISITES: ["course-registration", "prerequisites"] as const,
};

/** A term's order in the year is its semester number; schools have two, sometimes three. */
export const SEMESTERS = [1, 2, 3] as const;

/** The value a datetime-local input expects, in the browser's time zone. */
export const toDateTimeInput = (iso: string | null | undefined): string =>
  iso ? format(new Date(iso), "yyyy-MM-dd'T'HH:mm") : "";
