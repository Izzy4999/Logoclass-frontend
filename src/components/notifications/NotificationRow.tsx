import { cn, formatRelative } from "@/lib/utils";
import type { Notification } from "@/types/notification";

interface NotificationRowProps {
  notification: Notification;
  className?: string;
}

export const NotificationRow = ({ notification, className }: NotificationRowProps) => (
  <div className={cn("flex items-start gap-3 p-4 transition-colors", notification.isRead ? "opacity-60" : "bg-primary/5", className)}>
    <span
      aria-hidden="true"
      className={cn("mt-2 h-2 w-2 flex-shrink-0 rounded-full", notification.isRead ? "bg-muted-foreground" : "bg-primary")}
    />
    <div className="min-w-0 flex-1">
      <div className="mb-0.5 flex items-center justify-between gap-2">
        <p className="truncate text-sm font-medium">{notification.title}</p>
        <p className="flex-shrink-0 text-xs text-muted-foreground">{formatRelative(notification.createdAt)}</p>
      </div>
      <p className="line-clamp-2 text-xs text-muted-foreground">{notification.body}</p>
    </div>
  </div>
);
