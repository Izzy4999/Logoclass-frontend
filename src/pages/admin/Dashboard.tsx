import { Link } from "react-router-dom";
import { CalendarCheck, Megaphone } from "lucide-react";

import { KpiPanel } from "@/components/dashboard/KpiPanel";
import { RecentAnnouncementsPanel } from "@/components/dashboard/RecentAnnouncementsPanel";
import { RecentPaymentsPanel } from "@/components/dashboard/RecentPaymentsPanel";
import { ResultsStatusPanel } from "@/components/dashboard/ResultsStatusPanel";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";
import { useAuth } from "@/hooks/useAuth";
import { useCurrentTerm } from "@/hooks/useCurrentTerm";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { greetingFor } from "@/lib/utils";

const AdminDashboard = () => {
  const { user } = useAuth();
  const { labels } = useSchoolLabels();
  const term = useCurrentTerm();
  const { people, classes, assignments, announcements, payments } = useAdminDashboard();
  const greeting = `${greetingFor(new Date())}, ${user?.firstName ?? "there"}`;

  return (
    <div>
      {/* Bleeds to the edges of <main> so the ink band continues the header. */}
      <section className="guilloche -mx-4 -mt-6 px-4 pb-[74px] pt-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8 lg:pt-5">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <div className="min-w-0">
            <h1 className="font-display text-[28px] font-semibold leading-tight tracking-[-0.015em] text-white sm:text-[36px]">
              {greeting}
            </h1>
            <p className="mt-1.5 text-[15px] text-ink-foreground">{user?.tenant?.name ?? "Your school"} at a glance</p>
          </div>
          <div className="flex gap-2 sm:ml-auto">
            <Button asChild variant="onInk">
              <Link to="/announcements">
                <Megaphone aria-hidden="true" /> New announcement
              </Link>
            </Button>
            <Button asChild variant="ghostOnInk" className="hidden sm:inline-flex">
              <Link to="/analytics">Analytics</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="relative -mt-[50px] grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KpiPanel label="People" value={people.data} note="Staff, students and parents" to="/users" isLoading={people.isLoading} isError={people.isError} />
        <KpiPanel label={labels.class.plural} value={classes.data} note="Sections this year" to="/classes" isLoading={classes.isLoading} isError={classes.isError} />
        <KpiPanel label="Assignments" value={assignments.data} note="Set across all classes" to="/assignments" isLoading={assignments.isLoading} isError={assignments.isError} />
        <KpiPanel
          label="Announcements"
          value={announcements.data?.total}
          note="Sent to the school"
          to="/announcements"
          isLoading={announcements.isLoading}
          isError={announcements.isError}
        />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ResultsStatusPanel termName={term?.name} />
        <RecentPaymentsPanel payments={payments.data} isLoading={payments.isLoading} isError={payments.isError} />
        <RecentAnnouncementsPanel
          announcements={announcements.data?.items}
          isLoading={announcements.isLoading}
          isError={announcements.isError}
        />
        <Panel>
          <PanelHeader title="Attendance trend" description="Daily presence across the school" />
          <EmptyState
            icon={CalendarCheck}
            title="No trend to show yet"
            description="Attendance trends appear once the attendance service reports school-wide rates. Registers marked by teachers are on the attendance page."
            action={
              <Button asChild variant="secondary" size="sm">
                <Link to="/attendance">Open attendance</Link>
              </Button>
            }
            className="py-10"
          />
        </Panel>
      </div>
    </div>
  );
};

export default AdminDashboard;
