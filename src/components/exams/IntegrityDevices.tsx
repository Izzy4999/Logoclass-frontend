import { Panel, PanelHeader } from "@/components/ui/Panel";
import { EVENT_TIME_FORMAT } from "@/lib/exam-monitoring";
import { formatDate } from "@/lib/utils";
import type { IntegrityDevice } from "@/types/exam";

const UNKNOWN = "Unknown";

export const IntegrityDevices = ({ devices }: { devices: IntegrityDevice[] }) => (
  <Panel className="pb-5">
    <PanelHeader
      title="IP address and device"
      description="Each tab or device that held this attempt. IP addresses are deleted after 180 days."
    />
    <ul className="mt-4 divide-y divide-border border-t border-border">
      {devices.map((device) => (
        <li key={device.firstSeenAt} className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-center sm:gap-3">
          <span className="tabular-nums text-muted-foreground">{formatDate(device.firstSeenAt, EVENT_TIME_FORMAT)}</span>
          <span>
            <span className="font-medium">{device.browser ?? UNKNOWN}</span> on {device.os ?? UNKNOWN}
            <span className="text-muted-foreground"> · {device.deviceType ?? UNKNOWN}</span>
            {device.takeover && <span className="text-warning"> · took over from another tab or device</span>}
          </span>
          <code className="text-[13px] text-muted-foreground">{device.ip ?? "Deleted after retention period"}</code>
        </li>
      ))}
    </ul>
  </Panel>
);
