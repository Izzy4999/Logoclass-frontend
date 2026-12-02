import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from "recharts";
import {
  Users, School, UserCheck, ClipboardList,
  Wallet, Video,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { useAuth } from "@/hooks/useAuth";
import { useSchoolAnalytics } from "@/hooks/useSchoolAnalytics";

const ROLE_COLORS = ["#6366f1", "#22c55e", "#f97316", "#1e40af", "#0ea5e9", "#a855f7", "#94a3b8"];

// ─── helpers ─────────────────────────────────────────────────────────────────
const fmt = (n: number) =>
  n >= 1_000_000
    ? `₦${(n / 1_000_000).toFixed(1)}M`
    : n >= 1_000
    ? `₦${(n / 1_000).toFixed(0)}K`
    : String(n);

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.35, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

// ─── reusable chart card ──────────────────────────────────────────────────────
function ChartCard({ title, subtitle, children }: {
  title: string; subtitle?: string; children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground text-sm">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

// ─── custom tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }: {
  active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-md px-3 py-2 text-xs">
      <p className="font-semibold text-foreground mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-medium">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

// ─── main component ───────────────────────────────────────────────────────────
export default function AnalyticsPage() {
  const { user } = useAuth();
  const { data, isLoading, isError, refetch } = useSchoolAnalytics();

  if (isLoading) return <LoadingSpinner />;
  if (isError || !data) {
    return (
      <EmptyState
        title="Couldn't load analytics"
        description="Something went wrong. Please try again."
        action={
          <button onClick={() => refetch()} className="px-3 py-1.5 text-xs border rounded-md hover:bg-muted">
            Retry
          </button>
        }
      />
    );
  }

  const s = data.overview;

  const topStats = [
    { title: "Total Users",        value: s.totalUsers,                  sub: "All roles",            icon: Users,       color: "text-primary",    bg: "bg-blue-50"    },
    { title: "Class Sections",     value: s.totalClasses,                sub: "All classes",          icon: School,      color: "text-purple-600", bg: "bg-purple-50"  },
    { title: "Avg Attendance",     value: `${s.attendanceRateThisMonth}%`, sub: "This month",         icon: UserCheck,   color: "text-green-600",  bg: "bg-green-50"   },
    { title: "Assignments",        value: s.totalAssignments,            sub: "All time",             icon: ClipboardList, color: "text-orange-600", bg: "bg-orange-50" },
    { title: "Revenue Collected",  value: fmt(s.revenueCollected),       sub: "Last 7 months",        icon: Wallet,      color: "text-emerald-600",bg: "bg-emerald-50" },
    { title: "Live Classes Held",  value: s.liveClassesHeld,             sub: "All time",             icon: Video,       color: "text-sky-600",    bg: "bg-sky-50"     },
  ];

  return (
    <div>
      <PageHeader
        title="Analytics"
        description={`${user?.tenant?.name ?? "School"} — performance overview`}
      />

      {/* ── Top stat cards ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {topStats.map((s, i) => (
          <motion.div
            key={s.title}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={CARD_VARIANTS}
            className="bg-white rounded-xl border border-slate-200 shadow-sm p-4"
          >
            <div className={`inline-flex p-2 rounded-lg ${s.bg} mb-3`}>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </div>
            <p className="text-xs text-muted-foreground font-medium truncate">{s.title}</p>
            <p className="text-xl font-bold text-foreground mt-0.5">{s.value}</p>
            <p className="text-[11px] text-muted-foreground mt-1">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* ── Row 1: Attendance + Role distribution ───────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div className="lg:col-span-2">
          <ChartCard title="Attendance Trend" subtitle="Monthly attendance rate (%)">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={data.attendanceTrend}>
                <defs>
                  <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#1e40af" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#1e40af" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="rate" name="Attendance %" stroke="#1e40af" strokeWidth={2.5} fill="url(#attGrad)" dot={{ r: 3, fill: "#1e40af" }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="User Distribution" subtitle="By role">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={data.roleDistribution} cx="50%" cy="45%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {data.roleDistribution.map((entry, i) => (
                  <Cell key={entry.name} fill={ROLE_COLORS[i % ROLE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v} users`]} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* ── Row 2: Payments + Assignment completion ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <ChartCard title="Payment Collection" subtitle="Paid in each month (₦)">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.paymentTrend} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="collected" name="Collected" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Assignment Submission Rate" subtitle="By class (%)">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.submissionRates} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
              <YAxis dataKey="class" type="category" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={52} />
              <Tooltip formatter={(v) => [`${v}%`, "Submission rate"]} />
              <Bar dataKey="rate" name="Submission %" fill="#6366f1" radius={[0, 4, 4, 0]}
                label={{ position: "right", fontSize: 10, fill: "#64748b", formatter: (v: unknown) => `${v}%` }}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* ── Row 3: Enrollment growth + Quiz performance ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <ChartCard title="User Growth" subtitle="Total users and new sign-ups, last 7 months">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={data.userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="total"         name="Total users" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="registrations" name="New users"   stroke="#22c55e" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="Quiz Performance" subtitle="Avg score vs pass rate (%)">
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={data.quizPerformance}>
              <PolarGrid stroke="#f1f5f9" />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: 9 }} />
              <Radar name="Avg Score" dataKey="avg"      stroke="#1e40af" fill="#1e40af" fillOpacity={0.2} />
              <Radar name="Pass Rate" dataKey="passRate" stroke="#22c55e" fill="#22c55e" fillOpacity={0.15} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
