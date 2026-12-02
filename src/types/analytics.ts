import type { MonthlyGrowthPoint } from "./tenant";

export interface SchoolAnalytics {
  overview: {
    totalUsers: number;
    totalClasses: number;
    attendanceRateThisMonth: number;
    totalAssignments: number;
    revenueCollected: number;
    liveClassesHeld: number;
  };
  attendanceTrend: { month: string; rate: number }[];
  paymentTrend: { month: string; collected: number }[];
  userGrowth: MonthlyGrowthPoint[];
  roleDistribution: { name: string; value: number }[];
  submissionRates: { class: string; rate: number }[];
  quizPerformance: { name: string; avg: number; passRate: number }[];
}
