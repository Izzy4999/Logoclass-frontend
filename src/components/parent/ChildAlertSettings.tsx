import { BellRing } from "lucide-react";

import { AlertChannelSelect } from "@/components/parent-alerts/AlertChannelSelect";
import { useChildAlertChannel } from "@/hooks/useChildAlertChannel";
import { CARD } from "@/lib/form-styles";
import type { ParentChild } from "@/types/guardian";

interface ChildAlertSettingsProps {
  child: ParentChild;
}

export const ChildAlertSettings = ({ child }: ChildAlertSettingsProps) => {
  const setChannel = useChildAlertChannel(child.studentId);
  return (
    <section className={`${CARD} flex flex-wrap items-center justify-between gap-3 px-5 py-4`}>
      <div className="flex items-center gap-3">
        <BellRing className="h-5 w-5 text-primary" aria-hidden />
        <div>
          <p className="text-sm font-medium">Absence alerts</p>
          <p className="text-xs text-muted-foreground">
            {child.school.name} messages you the day {child.firstName} is marked absent.
          </p>
        </div>
      </div>
      <AlertChannelSelect
        id={`alert-channel-${child.studentId}`}
        label="Send by"
        value={child.alertChannel}
        disabled={setChannel.isPending}
        onChange={(channel) => setChannel.mutate(channel)}
      />
    </section>
  );
};
