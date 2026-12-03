import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute, GuestRoute, ForcePasswordChangeRoute, SuperAdminRoute, PlatformActionRoute, PermissionRoute, FeatureRoute } from "./guards";
import { AppShell } from "@/components/layout/AppShell";
import { AuthLayout } from "@/components/layout/AuthLayout";
import RouteError from "@/components/shared/RouteError";
import { L } from "./lazy";
import { FEATURE } from "@/lib/features";
import { BILLING_ROUTE, PLANS_ROUTE } from "@/lib/billing";
import { STUDY_PARTNER_QUESTIONS_ROUTE } from "@/lib/study-partner";
import { RESULTS_READER_PERMISSIONS, RESULTS_ROUTE, RESULTS_STAFF_PERMISSIONS } from "@/lib/results";
import { GUARDIAN_INVITE_ROUTE } from "@/lib/guardians";
import { IMPORT_ROUTE } from "@/lib/imports";
import { SETUP_ROUTE } from "@/lib/setup-target";
import { PARENT_ALERTS_ROUTE } from "@/lib/parent-alerts";
import { COURSE_REGISTRATION_ROUTE } from "@/lib/course-registration";
import { ACADEMIC_RECORDS_ROUTE } from "@/lib/academic-records";
import { ACADEMY_ROUTE } from "@/lib/academy";
import { PLATFORM_ROUTE } from "@/lib/platform";
import { WALLET_ROUTE } from "@/lib/wallet";

export const router = createBrowserRouter([
  // ─── Guest routes ────────────────────────────────────────────────────────────
  {
    element: <GuestRoute />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: L(() => import("@/pages/auth/Login")) },
          { path: "/register", element: L(() => import("@/pages/auth/Register")) },
          { path: "/forgot-password", element: L(() => import("@/pages/auth/ForgotPassword")) },
          { path: "/reset-password", element: L(() => import("@/pages/auth/ResetPassword")) },
        ],
      },
    ],
  },

  // ─── Guardian invitation (signed in or not) ─────────────────────────────────
  {
    element: <AuthLayout />,
    errorElement: <RouteError />,
    children: [
      { path: GUARDIAN_INVITE_ROUTE, element: L(() => import("@/pages/auth/GuardianInvite")) },
      { path: ACADEMY_ROUTE.VERIFY, element: L(() => import("@/pages/auth/VerifyCertificate")) },
    ],
  },

  // ─── Force password change ──────────────────────────────────────────────────
  {
    element: <ForcePasswordChangeRoute />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/change-password", element: L(() => import("@/pages/auth/ForceChangePassword")) },
        ],
      },
    ],
  },

  // ─── Protected routes ────────────────────────────────────────────────────────
  {
    element: <ProtectedRoute />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AppShell />,
        errorElement: <RouteError />,
        children: [
          { path: "/dashboard", element: L(() => import("@/pages/shared/Dashboard")) },
          { path: "/profile", element: L(() => import("@/pages/shared/Profile")) },
          {
            element: <FeatureRoute feature={FEATURE.MESSAGING} />,
            children: [
              { path: "/messages", element: L(() => import("@/pages/shared/Messages")) },
              { path: "/messages/:id", element: <Navigate to="/messages" replace /> },
            ],
          },
          {
            element: <FeatureRoute feature={FEATURE.NOTIFICATIONS} />,
            children: [
              { path: "/notifications", element: L(() => import("@/pages/shared/Notifications")) },
            ],
          },

          // Super Admin
          {
            element: <SuperAdminRoute />,
            children: [
              { path: "/super/dashboard", element: L(() => import("@/pages/super/Dashboard")) },
              { path: "/super/tenants", element: L(() => import("@/pages/super/Tenants")) },
              { path: "/super/tenants/new", element: L(() => import("@/pages/super/NewTenant")) },
              { path: "/super/tenants/:id", element: L(() => import("@/pages/super/TenantDetail")) },
              { path: "/super/users", element: L(() => import("@/pages/super/Users")) },
              { path: "/super/analytics", element: L(() => import("@/pages/super/Analytics")) },
              { path: PLANS_ROUTE, element: L(() => import("@/pages/super/Plans")) },
              { path: PLATFORM_ROUTE.SUBSCRIPTIONS, element: L(() => import("@/pages/super/Subscriptions")) },
              { path: PLATFORM_ROUTE.COLLECTIONS, element: L(() => import("@/pages/super/Collections")) },
              {
                element: <PlatformActionRoute action="MANAGE_STAFF" />,
                children: [{ path: PLATFORM_ROUTE.TEAM, element: L(() => import("@/pages/super/Team")) }],
              },
            ],
          },

          // Users
          {
            element: <PermissionRoute permissions={["MANAGE_USERS"]} />,
            children: [
              { path: "/users", element: L(() => import("@/pages/admin/Users")) },
              { path: "/users/:id", element: L(() => import("@/pages/admin/UserDetail")) },
              {
                element: <FeatureRoute feature={FEATURE.BULK_IMPORT} />,
                children: [{ path: IMPORT_ROUTE, element: L(() => import("@/pages/admin/BulkImport")) }],
              },
              {
                element: <FeatureRoute feature={FEATURE.PARENT_ALERTS} />,
                children: [{ path: PARENT_ALERTS_ROUTE, element: L(() => import("@/pages/admin/ParentAlerts")) }],
              },
            ],
          },

          // Roles
          {
            element: <PermissionRoute permissions={["MANAGE_ROLES"]} />,
            children: [
              { path: "/roles", element: L(() => import("@/pages/admin/Roles")) },
            ],
          },

          // Classes
          {
            element: <PermissionRoute permissions={["MANAGE_CLASSES"]} />,
            children: [
              { path: "/classes", element: L(() => import("@/pages/admin/Classes")) },
              { path: "/grade-levels", element: L(() => import("@/pages/admin/GradeLevels")) },
              { path: "/subjects", element: L(() => import("@/pages/admin/Subjects")) },
              { path: "/academic-years", element: L(() => import("@/pages/admin/AcademicYears")) },
              { path: "/enrollments", element: L(() => import("@/pages/admin/Enrollments")) },
              { path: "/course-enrollments", element: L(() => import("@/pages/admin/CourseEnrollments")) },
              { path: "/academic-setup", element: L(() => import("@/pages/admin/AcademicSetup")) },
            ],
          },
          {
            element: <PermissionRoute permissions={["MANAGE_LESSONS"]} />,
            children: [
              { path: "/curriculum", element: L(() => import("@/pages/admin/Curriculum")) },
            ],
          },

          // Course registration (T1)
          {
            element: <FeatureRoute feature={FEATURE.COURSE_REGISTRATION} />,
            children: [
              { path: COURSE_REGISTRATION_ROUTE.MINE, element: L(() => import("@/pages/student/CourseRegistration")) },
              {
                element: <PermissionRoute permissions={["MANAGE_CLASSES"]} />,
                children: [{ path: COURSE_REGISTRATION_ROUTE.SETUP, element: L(() => import("@/pages/admin/CourseRegistrationSetup")) }],
              },
            ],
          },

          // Academy delivery (T3)
          {
            element: <FeatureRoute feature={FEATURE.ACADEMY_DELIVERY} />,
            children: [
              { path: ACADEMY_ROUTE.MINE, element: L(() => import("@/pages/student/MyProgrammes")) },
              { path: ACADEMY_ROUTE.PROGRAMME, element: L(() => import("@/pages/student/ProgrammeProgress")) },
              {
                element: <PermissionRoute permissions={["MANAGE_CLASSES"]} />,
                children: [{ path: ACADEMY_ROUTE.SETUP, element: L(() => import("@/pages/admin/AcademySetup")) }],
              },
            ],
          },

          // GPA and transcripts (T2)
          {
            element: <FeatureRoute feature={FEATURE.GPA_TRANSCRIPTS} />,
            children: [
              { path: ACADEMIC_RECORDS_ROUTE.MINE, element: L(() => import("@/pages/student/MyTranscript")) },
              { path: ACADEMIC_RECORDS_ROUTE.VIEW, element: L(() => import("@/pages/TranscriptView")) },
              {
                element: <PermissionRoute permissions={RESULTS_READER_PERMISSIONS} />,
                children: [{ path: ACADEMIC_RECORDS_ROUTE.STAFF, element: L(() => import("@/pages/admin/Transcripts")) }],
              },
            ],
          },

          // Results
          {
            element: <FeatureRoute feature={FEATURE.RESULTS} />,
            children: [
              { path: RESULTS_ROUTE.MINE, element: L(() => import("@/pages/student/MyResults")) },
              {
                element: <PermissionRoute permissions={RESULTS_STAFF_PERMISSIONS} />,
                children: [{ path: RESULTS_ROUTE.ENTRY, element: L(() => import("@/pages/shared/ResultsPage")) }],
              },
              {
                element: <PermissionRoute permissions={["MANAGE_RESULTS"]} />,
                children: [{ path: RESULTS_ROUTE.SETUP, element: L(() => import("@/pages/admin/ResultsSetup")) }],
              },
            ],
          },

          // Analytics (admin)
          { path: "/analytics", element: L(() => import("@/pages/shared/AnalyticsPage")) },

          // Lessons
          { path: "/lessons", element: L(() => import("@/pages/shared/LessonsPage")) },
          { path: "/lessons/new", element: L(() => import("@/pages/shared/LessonForm")) },
          { path: "/lessons/:id", element: L(() => import("@/pages/shared/LessonDetail")) },
          { path: "/lessons/:id/edit", element: L(() => import("@/pages/shared/LessonForm")) },

          // Live Classes
          {
            element: <FeatureRoute feature={FEATURE.LIVE_CLASSES} />,
            children: [
              { path: "/live-classes", element: L(() => import("@/pages/shared/LiveClassesPage")) },
              { path: "/live-classes/new", element: L(() => import("@/pages/shared/LiveClassForm")) },
              { path: "/live-classes/:id/edit", element: L(() => import("@/pages/shared/LiveClassForm")) },
              { path: "/live-classes/:id/room", element: L(() => import("@/pages/shared/LiveClassRoom")) },
            ],
          },
          {
            element: <FeatureRoute feature={FEATURE.CLASS_RECORDING} />,
            children: [
              { path: "/live-classes/:id/recording", element: L(() => import("@/pages/shared/LiveClassRecordingPage")) },
            ],
          },

          // Assignments
          { path: "/assignments", element: L(() => import("@/pages/shared/AssignmentsPage")) },
          { path: "/assignments/new", element: L(() => import("@/pages/shared/AssignmentForm")) },
          { path: "/assignments/:id", element: L(() => import("@/pages/shared/AssignmentDetail")) },
          { path: "/assignments/:id/edit", element: L(() => import("@/pages/shared/AssignmentForm")) },

          // Quizzes
          {
            element: <FeatureRoute feature={FEATURE.QUIZZES} />,
            children: [
              { path: "/quizzes", element: L(() => import("@/pages/shared/QuizzesPage")) },
              { path: "/quizzes/new", element: L(() => import("@/pages/shared/QuizForm")) },
              { path: "/quizzes/:id/edit", element: L(() => import("@/pages/shared/QuizForm")) },
              { path: "/quizzes/:id/attempt", element: L(() => import("@/pages/student/QuizAttempt")) },
            ],
          },

          // Exams
          { path: "/exams", element: L(() => import("@/pages/shared/ExamsPage")) },
          { path: "/exams/new", element: L(() => import("@/pages/shared/ExamForm")) },
          { path: "/exams/:id/edit", element: L(() => import("@/pages/shared/ExamForm")) },
          { path: "/exams/:id/room", element: L(() => import("@/pages/student/ExamRoom")) },
          { path: "/exams/:id/attempts", element: L(() => import("@/pages/shared/ExamAttemptsPage")) },
          { path: "/exams/:id/attempts/:attemptId", element: L(() => import("@/pages/shared/AttemptIntegrityPage")) },

          // AI study partner: what students asked
          {
            element: <FeatureRoute feature={FEATURE.AI_STUDY_PARTNER} />,
            children: [
              {
                element: <PermissionRoute permissions={["MANAGE_ASSIGNMENTS"]} />,
                children: [
                  { path: STUDY_PARTNER_QUESTIONS_ROUTE, element: L(() => import("@/pages/shared/StudyPartnerQuestionsPage")) },
                ],
              },
            ],
          },

          // Attendance
          { path: "/attendance", element: L(() => import("@/pages/shared/AttendancePage")) },

          // Announcements
          { path: "/announcements", element: L(() => import("@/pages/shared/AnnouncementsPage")) },

          // Payments
          {
            element: <FeatureRoute feature={FEATURE.FEE_INVOICING} />,
            children: [
              { path: "/my-fees", element: L(() => import("@/pages/student/MyFees")) },
              { path: "/my-fees/receipts/:id", element: L(() => import("@/pages/shared/ReceiptPage")) },
              {
                element: <PermissionRoute permissions={["MANAGE_PAYMENTS"]} />,
                children: [
                  { path: "/fees", element: L(() => import("@/pages/shared/FeesPage")) },
                  { path: "/invoices", element: L(() => import("@/pages/admin/InvoicesPage")) },
                  { path: "/payments", element: L(() => import("@/pages/shared/PaymentsPage")) },
                  { path: "/receipts/:id", element: L(() => import("@/pages/shared/ReceiptPage")) },
                ],
              },
            ],
          },
          {
            element: <FeatureRoute feature={FEATURE.PAYMENTS} />,
            children: [
              { path: "/payments/callback", element: L(() => import("@/pages/shared/PaymentCallback")) },
              {
                element: <PermissionRoute permissions={["MANAGE_PAYMENTS"]} />,
                children: [{ path: WALLET_ROUTE, element: L(() => import("@/pages/admin/WalletPage")) }],
              },
            ],
          },

          // Timetable
          { path: "/timetable", element: L(() => import("@/pages/shared/TimetablePage")) },

          // Admin-only
          {
            element: <PermissionRoute permissions={["VIEW_ACTION_LOGS"]} />,
            children: [
              { path: "/action-logs", element: L(() => import("@/pages/admin/ActionLogs")) },
            ],
          },
          {
            element: <PermissionRoute permissions={["MANAGE_TENANT_SETTINGS"]} />,
            children: [
              { path: "/settings", element: L(() => import("@/pages/admin/Settings")) },
              { path: SETUP_ROUTE, element: L(() => import("@/pages/admin/SchoolSetup")) },
              { path: BILLING_ROUTE, element: L(() => import("@/pages/admin/Billing")) },
            ],
          },
        ],
      },
    ],
  },

  // ─── Fallback ────────────────────────────────────────────────────────────────
  { path: "/", element: <Navigate to="/dashboard" replace /> },
  { path: "*", element: <Navigate to="/dashboard" replace /> },
]);
