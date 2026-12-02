import { ALERT_CHANNEL_LABEL, ALERT_CHANNELS } from "@/lib/parent-alerts";
import { cn } from "@/lib/utils";
import type { ParentAlertChannel } from "@/types/guardian";

interface AlertChannelSelectProps {
  id: string;
  label: string;
  value: ParentAlertChannel;
  disabled?: boolean;
  onChange: (channel: ParentAlertChannel) => void;
  className?: string;
}

const isChannel = (value: string): value is ParentAlertChannel =>
  (ALERT_CHANNELS as readonly string[]).includes(value);

/** One control for SMS / WhatsApp / Off, used by staff on a guardian and by the parent on a child. */
export const AlertChannelSelect = ({ id, label, value, disabled, onChange, className }: AlertChannelSelectProps) => (
  <div className={cn("flex items-center gap-2", className)}>
    <label htmlFor={id} className="text-xs text-muted-foreground">{label}</label>
    <select
      id={id}
      value={value}
      disabled={disabled}
      onChange={(event) => isChannel(event.target.value) && onChange(event.target.value)}
      className="rounded-lg border border-input bg-card px-2 py-1 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/25 disabled:opacity-50"
    >
      {ALERT_CHANNELS.map((channel) => (
        <option key={channel} value={channel}>{ALERT_CHANNEL_LABEL[channel]}</option>
      ))}
    </select>
  </div>
);
