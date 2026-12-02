export interface CourseSummary {
  id: string;
  name: string;
  code: string | null;
  creditUnits: number | null;
}

export interface RegistrationTerm {
  id: string;
  name: string;
  order: number;
  academicYearId: string;
  registrationOpensAt: string | null;
  registrationClosesAt: string | null;
  minCreditLoad: number | null;
  maxCreditLoad: number | null;
}

export interface CourseOption {
  subjectId: string;
  code: string | null;
  name: string;
  creditUnits: number;
  required: boolean;
  carryover: boolean;
  /** False for a registration whose offering the school has since removed. */
  offered: boolean;
  registered: boolean;
  prerequisites: { id: string; name: string; passed: boolean }[];
}

export interface CourseRegistration {
  term: RegistrationTerm & { isOpen: boolean };
  gradeLevel: { id: string; name: string };
  programme: { id: string; name: string } | null;
  courses: CourseOption[];
  registeredCredits: number;
}

export interface CourseOffering {
  id: string;
  semester: number;
  isRequired: boolean;
  subject: CourseSummary;
  gradeLevel: { id: string; name: string };
  programme: { id: string; name: string } | null;
}

export interface CourseOfferingInput {
  subjectId: string;
  gradeLevelId: string;
  programmeId?: string;
  semester: number;
  isRequired: boolean;
}

export interface CourseOfferingFilter {
  gradeLevelId?: string;
  programmeId?: string;
  semester?: number;
}

export interface CoursePrerequisite {
  id: string;
  subject: CourseSummary;
  prerequisite: CourseSummary;
}

export interface CoursePrerequisiteInput {
  subjectId: string;
  prerequisiteId: string;
}

export interface RegistrationSettingsInput {
  opensAt: string;
  closesAt: string;
  minCreditLoad: number;
  maxCreditLoad: number;
}
