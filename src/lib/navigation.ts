import {
  LayoutDashboard, FileUp, Users, Shield, School, BookOpen, Video, ClipboardList, PenTool, FileText,
  Calendar, UserCheck, Megaphone, CreditCard, Receipt, Wallet, ScrollText, Settings, MessageSquare, Bell,
  User, Building2, BarChart2, CalendarDays, GitBranch, ListTree, Award, SlidersHorizontal, Layers, Landmark,
  MessageCircleQuestion, BellRing, BookOpenCheck, GraduationCap, Route, ShieldCheck, Wand2, PiggyBank,
} from "lucide-react";

import { INSTITUTION } from "@/lib/academic";
import { BILLING_ROUTE, PLANS_ROUTE } from "@/lib/billing";
import { FEATURE } from "@/lib/features";
import { IMPORT_ROUTE } from "@/lib/imports";
import { SETUP_ROUTE } from "@/lib/setup-target";
import { PLATFORM_ROUTE } from "@/lib/platform";
import { WALLET_ROUTE } from "@/lib/wallet";
import { PARENT_ALERTS_ROUTE } from "@/lib/parent-alerts";
import { COURSE_REGISTRATION_ROUTE } from "@/lib/course-registration";
import { ACADEMIC_RECORDS_ROUTE } from "@/lib/academic-records";
import { ACADEMY_ROUTE } from "@/lib/academy";
import { RESULTS_READER_PERMISSIONS, RESULTS_ROUTE, RESULTS_STAFF_PERMISSIONS } from "@/lib/results";
import { STUDY_PARTNER_QUESTIONS_ROUTE } from "@/lib/study-partner";
import type { SchoolLabels } from "@/types/academic";
import type { InstitutionType } from "@/types/academic";
import type { NavGroup, NavItem } from "@/types/navigation";

const UNIVERSITY_ONLY: InstitutionType[] = [INSTITUTION.UNIVERSITY];
const ACADEMY_ONLY: InstitutionType[] = [INSTITUTION.ACADEMY];
// Academies have no levels: learners join programmes and cohorts instead.
const WITH_LEVELS: InstitutionType[] = [INSTITUTION.SCHOOL, INSTITUTION.UNIVERSITY];

export const NAV_GROUP = {
  OVERVIEW: "Overview",
  ACADEMICS: "Academics",
  TEACHING: "Teaching",
  LEARNING: "Learning",
  SCHOOL_OFFICE: "School office",
  PLATFORM: "Platform",
  BILLING: "Billing",
  PEOPLE: "People",
  ACCOUNT: "Account",
} as const;

const DASHBOARD: NavItem = { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, alwaysShow: true };
const TIMETABLE: NavItem = { label: "Timetable", path: "/timetable", icon: CalendarDays, alwaysShow: true };

export const adminNav = (labels: SchoolLabels): NavGroup[] => [
  {
    title: NAV_GROUP.OVERVIEW,
    items: [
      DASHBOARD,
      { label: "Announcements", path: "/announcements", icon: Megaphone, permission: "CREATE_ANNOUNCEMENT" },
      { label: "Analytics", path: "/analytics", icon: BarChart2, alwaysShow: true },
    ],
  },
  {
    title: NAV_GROUP.ACADEMICS,
    items: [
      { label: "School setup", path: SETUP_ROUTE, icon: Wand2, permission: "MANAGE_TENANT_SETTINGS" },
      { label: "Academic setup", path: "/academic-setup", icon: GitBranch, permission: "MANAGE_CLASSES" },
      { label: labels.class.plural, path: "/classes", icon: School, permission: "MANAGE_CLASSES" },
      { label: labels.level.plural, path: "/grade-levels", icon: Layers, permission: "MANAGE_CLASSES", institutionTypes: WITH_LEVELS },
      { label: labels.subject.plural, path: "/subjects", icon: FileText, permission: "MANAGE_CLASSES" },
      { label: "Curriculum", path: "/curriculum", icon: ListTree, permission: "MANAGE_LESSONS" },
      { label: "Academic years", path: "/academic-years", icon: Calendar, permission: "MANAGE_CLASSES" },
      { label: "Enrolments", path: "/enrollments", icon: UserCheck, permission: "MANAGE_CLASSES" },
      { label: "Course registration", path: COURSE_REGISTRATION_ROUTE.SETUP, icon: BookOpenCheck, permission: "MANAGE_CLASSES", feature: FEATURE.COURSE_REGISTRATION, institutionTypes: UNIVERSITY_ONLY },
      { label: "Academy delivery", path: ACADEMY_ROUTE.SETUP, icon: Route, permission: "MANAGE_CLASSES", feature: FEATURE.ACADEMY_DELIVERY, institutionTypes: ACADEMY_ONLY },
      { label: "Timetable", path: "/timetable", icon: CalendarDays, permission: "MANAGE_TIMETABLE" },
      { label: "Attendance", path: "/attendance", icon: UserCheck, permission: "MARK_ATTENDANCE" },
      { label: "Results", path: RESULTS_ROUTE.ENTRY, icon: Award, anyPermission: RESULTS_STAFF_PERMISSIONS, feature: FEATURE.RESULTS },
      { label: "GPA and transcripts", path: ACADEMIC_RECORDS_ROUTE.STAFF, icon: GraduationCap, anyPermission: RESULTS_READER_PERMISSIONS, feature: FEATURE.GPA_TRANSCRIPTS, institutionTypes: UNIVERSITY_ONLY },
      { label: "Results setup", path: RESULTS_ROUTE.SETUP, icon: SlidersHorizontal, permission: "MANAGE_RESULTS", feature: FEATURE.RESULTS },
    ],
  },
  {
    title: NAV_GROUP.TEACHING,
    items: [
      { label: "Lessons", path: "/lessons", icon: BookOpen, permission: "MANAGE_LESSONS" },
      { label: "Live classes", path: "/live-classes", icon: Video, permission: "MANAGE_LIVE_CLASSES", feature: FEATURE.LIVE_CLASSES },
      { label: "Assignments", path: "/assignments", icon: ClipboardList, permission: "MANAGE_ASSIGNMENTS" },
      { label: "Quizzes", path: "/quizzes", icon: PenTool, permission: "MANAGE_QUIZZES", feature: FEATURE.QUIZZES },
      { label: "Exams", path: "/exams", icon: FileText, permission: "MANAGE_EXAMS" },
      { label: "Study partner questions", path: STUDY_PARTNER_QUESTIONS_ROUTE, icon: MessageCircleQuestion, permission: "MANAGE_ASSIGNMENTS", feature: FEATURE.AI_STUDY_PARTNER },
    ],
  },
  {
    title: NAV_GROUP.SCHOOL_OFFICE,
    items: [
      { label: "Users", path: "/users", icon: Users, permission: "MANAGE_USERS" },
      { label: "Bulk import", path: IMPORT_ROUTE, icon: FileUp, permission: "MANAGE_USERS", feature: FEATURE.BULK_IMPORT },
      { label: "Parent alerts", path: PARENT_ALERTS_ROUTE, icon: BellRing, permission: "MANAGE_USERS", feature: FEATURE.PARENT_ALERTS },
      { label: "Roles", path: "/roles", icon: Shield, permission: "MANAGE_ROLES" },
      { label: "Fees", path: "/fees", icon: CreditCard, permission: "MANAGE_PAYMENTS", feature: FEATURE.FEE_INVOICING },
      { label: "Invoices", path: "/invoices", icon: Receipt, permission: "MANAGE_PAYMENTS", feature: FEATURE.FEE_INVOICING },
      { label: "Payments", path: "/payments", icon: Wallet, permission: "MANAGE_PAYMENTS", feature: FEATURE.FEE_INVOICING },
      { label: "Wallet", path: WALLET_ROUTE, icon: PiggyBank, permission: "MANAGE_PAYMENTS", feature: FEATURE.PAYMENTS },
      { label: "Action logs", path: "/action-logs", icon: ScrollText, permission: "VIEW_ACTION_LOGS" },
      { label: "Settings", path: "/settings", icon: Settings, permission: "MANAGE_TENANT_SETTINGS" },
      { label: "Billing", path: BILLING_ROUTE, icon: Landmark, permission: "MANAGE_TENANT_SETTINGS" },
    ],
  },
];

export const TEACHER_NAV: NavGroup[] = [
  { title: NAV_GROUP.OVERVIEW, items: [DASHBOARD, TIMETABLE, { label: "Announcements", path: "/announcements", icon: Megaphone, permission: "CREATE_ANNOUNCEMENT" }] },
  {
    title: NAV_GROUP.TEACHING,
    items: [
      { label: "Lessons", path: "/lessons", icon: BookOpen, permission: "MANAGE_LESSONS" },
      { label: "Curriculum", path: "/curriculum", icon: ListTree, permission: "MANAGE_LESSONS" },
      { label: "Live classes", path: "/live-classes", icon: Video, permission: "MANAGE_LIVE_CLASSES", feature: FEATURE.LIVE_CLASSES },
      { label: "Assignments", path: "/assignments", icon: ClipboardList, permission: "MANAGE_ASSIGNMENTS" },
      { label: "Quizzes", path: "/quizzes", icon: PenTool, permission: "MANAGE_QUIZZES", feature: FEATURE.QUIZZES },
      { label: "Exams", path: "/exams", icon: FileText, permission: "MANAGE_EXAMS" },
      { label: "Study partner questions", path: STUDY_PARTNER_QUESTIONS_ROUTE, icon: MessageCircleQuestion, permission: "MANAGE_ASSIGNMENTS", feature: FEATURE.AI_STUDY_PARTNER },
    ],
  },
  {
    title: NAV_GROUP.ACADEMICS,
    items: [
      { label: "Results", path: RESULTS_ROUTE.ENTRY, icon: Award, anyPermission: RESULTS_STAFF_PERMISSIONS, feature: FEATURE.RESULTS },
      { label: "GPA and transcripts", path: ACADEMIC_RECORDS_ROUTE.STAFF, icon: GraduationCap, anyPermission: RESULTS_READER_PERMISSIONS, feature: FEATURE.GPA_TRANSCRIPTS, institutionTypes: UNIVERSITY_ONLY },
      { label: "Attendance", path: "/attendance", icon: UserCheck, permission: "MARK_ATTENDANCE" },
    ],
  },
];

export const STUDENT_NAV: NavGroup[] = [
  { title: NAV_GROUP.OVERVIEW, items: [DASHBOARD, TIMETABLE] },
  {
    title: NAV_GROUP.LEARNING,
    items: [
      { label: "Lessons", path: "/lessons", icon: BookOpen, alwaysShow: true },
      { label: "Live classes", path: "/live-classes", icon: Video, alwaysShow: true, feature: FEATURE.LIVE_CLASSES },
      { label: "Assignments", path: "/assignments", icon: ClipboardList, alwaysShow: true },
      { label: "Quizzes", path: "/quizzes", icon: PenTool, alwaysShow: true, feature: FEATURE.QUIZZES },
      { label: "Exams", path: "/exams", icon: FileText, alwaysShow: true },
      { label: "Course registration", path: COURSE_REGISTRATION_ROUTE.MINE, icon: BookOpenCheck, alwaysShow: true, feature: FEATURE.COURSE_REGISTRATION, institutionTypes: UNIVERSITY_ONLY },
      { label: "Transcript", path: ACADEMIC_RECORDS_ROUTE.MINE, icon: GraduationCap, alwaysShow: true, feature: FEATURE.GPA_TRANSCRIPTS, institutionTypes: UNIVERSITY_ONLY },
      { label: "My programmes", path: ACADEMY_ROUTE.MINE, icon: Route, alwaysShow: true, feature: FEATURE.ACADEMY_DELIVERY, institutionTypes: ACADEMY_ONLY },
    ],
  },
  {
    title: NAV_GROUP.SCHOOL_OFFICE,
    items: [
      { label: "Attendance", path: "/attendance", icon: UserCheck, alwaysShow: true },
      { label: "Fees", path: "/my-fees", icon: CreditCard, alwaysShow: true, feature: FEATURE.FEE_INVOICING },
    ],
  },
];

export const PARENT_NAV: NavGroup[] = [
  { title: NAV_GROUP.OVERVIEW, items: [DASHBOARD, TIMETABLE] },
  {
    title: NAV_GROUP.SCHOOL_OFFICE,
    items: [
      { label: "Attendance", path: "/attendance", icon: UserCheck, alwaysShow: true },
      { label: "Results", path: RESULTS_ROUTE.MINE, icon: Award, alwaysShow: true, feature: FEATURE.RESULTS },
      { label: "Fees", path: "/my-fees", icon: CreditCard, alwaysShow: true, feature: FEATURE.FEE_INVOICING },
    ],
  },
];

/** A parent account has no school of its own and reaches only its children's portal. */
export const PARENT_ACCOUNT_NAV: NavGroup[] = [
  { title: NAV_GROUP.OVERVIEW, items: [{ label: "My children", path: "/dashboard", icon: Users, alwaysShow: true }] },
];

export const SUPER_ADMIN_NAV: NavGroup[] = [
  {
    title: NAV_GROUP.PLATFORM,
    items: [
      { label: "Overview", path: PLATFORM_ROUTE.OVERVIEW, icon: LayoutDashboard, alwaysShow: true },
      { label: "Schools", path: PLATFORM_ROUTE.SCHOOLS, icon: Building2, alwaysShow: true },
    ],
  },
  {
    title: NAV_GROUP.BILLING,
    items: [
      { label: "Plans", path: PLANS_ROUTE, icon: ScrollText, alwaysShow: true },
      { label: "Subscriptions", path: PLATFORM_ROUTE.SUBSCRIPTIONS, icon: Receipt, alwaysShow: true },
      { label: "Collections", path: PLATFORM_ROUTE.COLLECTIONS, icon: Landmark, alwaysShow: true },
    ],
  },
  {
    title: NAV_GROUP.PEOPLE,
    items: [
      { label: "Users", path: PLATFORM_ROUTE.USERS, icon: Users, alwaysShow: true },
      { label: "Analytics", path: PLATFORM_ROUTE.ANALYTICS, icon: BarChart2, alwaysShow: true },
      { label: "Team", path: PLATFORM_ROUTE.TEAM, icon: ShieldCheck, platformAction: "MANAGE_STAFF" },
    ],
  },
];

export const ACCOUNT_NAV: NavGroup = {
  title: NAV_GROUP.ACCOUNT,
  items: [
    { label: "Messages", path: "/messages", icon: MessageSquare, alwaysShow: true, feature: FEATURE.MESSAGING, count: "unreadMessages" },
    { label: "Notifications", path: "/notifications", icon: Bell, alwaysShow: true, feature: FEATURE.NOTIFICATIONS, count: "unreadNotifications" },
    { label: "Profile", path: "/profile", icon: User, alwaysShow: true },
  ],
};

/** Counts above this read as "99+" so the pill keeps its width. */
export const NAV_COUNT_CAP = 99;
export const COMMAND_SHORTCUT_KEY = "k";
