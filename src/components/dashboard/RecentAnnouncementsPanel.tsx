import { Link } from "react-router-dom";
import { Megaphone } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { RowSkeleton } from "@/components/ui/Skeleton";
import { formatRelative } from "@/lib/utils";
import type { Announcement } from "@/types/notification";

interface RecentAnnouncementsPanelProps {
  announcements: Announcement[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

export const RecentAnnouncementsPanel = ({ announcements, isLoading, isError }: RecentAnnouncementsPanelProps) => (
  <Panel className="flex flex-col">
    <PanelHeader
      title="Announcements"
      action={<Link to="/announcements" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">All announcements</Link>}
    />
    <div className="mt-2 flex-1 px-5 pb-4 sm:px-6">
      {isLoading && Array.from({ length: 3 }, (_, i) => <RowSkeleton key={i} cols={2} />)}
      {isError && <p className="py-8 text-center text-sm text-muted-foreground">Announcements couldn't load. Refresh to try again.</p>}
      {announcements && announcements.length === 0 && (
        <EmptyState icon={Megaphone} title="Nothing announced yet" description="Announcements you send to staff, students or parents are listed here." className="py-8" />
      )}
      {announcements && announcements.length > 0 && (
        <ul>
          {announcements.map((announcement) => (
            <li key={announcement.id} className="flex items-baseline gap-4 border-b border-border py-3 last:border-0">
              <span className="min-w-0 flex-1 truncate text-sm font-medium">{announcement.title}</span>
              <span className="flex-shrink-0 text-xs text-muted-foreground">{formatRelative(announcement.createdAt)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  </Panel>
);
