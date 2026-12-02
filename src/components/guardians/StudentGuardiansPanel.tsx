import { useState } from "react";
import { Mail, Phone, Trash2, UserPlus, Users } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import EmptyState from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { AddGuardianModal } from "@/components/guardians/AddGuardianModal";
import { GuardianStatusBadge } from "@/components/guardians/GuardianStatusBadge";
import { AlertChannelSelect } from "@/components/parent-alerts/AlertChannelSelect";
import { useAuth } from "@/hooks/useAuth";
import { useGuardianMutations } from "@/hooks/useGuardianMutations";
import { useStudentGuardians } from "@/hooks/useStudentGuardians";
import { CARD, DANGER_ICON_BUTTON, PRIMARY_BUTTON } from "@/lib/form-styles";
import { FEATURE, userHasFeature } from "@/lib/features";
import { RELATIONSHIP_LABEL } from "@/lib/guardians";
import { formatDate } from "@/lib/utils";
import type { Guardian } from "@/types/guardian";

interface StudentGuardiansPanelProps {
  studentId: string;
}

export const StudentGuardiansPanel = ({ studentId }: StudentGuardiansPanelProps) => {
  const { data: guardians, isLoading, isError } = useStudentGuardians(studentId);
  const { remove, setAlertChannel } = useGuardianMutations(studentId);
  const { user } = useAuth();
  const alertsOn = userHasFeature(user, FEATURE.PARENT_ALERTS);
  const [isAdding, setIsAdding] = useState(false);
  const [removing, setRemoving] = useState<Guardian | null>(null);

  const confirmRemove = (): void => {
    if (!removing) return;
    remove.mutate(removing.id, { onSuccess: () => setRemoving(null) });
  };

  return (
    <section aria-labelledby="guardians-heading" className={`${CARD} p-6 space-y-4`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="guardians-heading" className="text-base font-semibold">Guardians</h2>
          <p className="text-sm text-muted-foreground">
            Parents see attendance, published results and fees once they confirm the emailed link.
          </p>
        </div>
        <button type="button" className={PRIMARY_BUTTON} onClick={() => setIsAdding(true)}>
          <UserPlus className="h-4 w-4" /> Add guardian
        </button>
      </div>

      {isLoading && <Skeleton className="h-20 w-full" />}
      {isError && <p className="text-sm text-destructive">Guardians could not be loaded. Please try again.</p>}
      {guardians?.length === 0 && (
        <EmptyState icon={Users} title="No guardians yet" description="Add a parent or guardian so they can follow this pupil." />
      )}
      {guardians && guardians.length > 0 && (
        <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
          {guardians.map((guardian) => (
            <li key={guardian.id} className="flex items-center gap-4 px-4 py-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{guardian.firstName} {guardian.lastName}</p>
                  <span className="text-xs text-muted-foreground">{RELATIONSHIP_LABEL[guardian.relationship]}</span>
                  <GuardianStatusBadge status={guardian.status} />
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Mail className="h-3.5 w-3.5" />{guardian.email}</span>
                  {guardian.phone && <span className="inline-flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{guardian.phone}</span>}
                  {guardian.confirmedAt && <span>Confirmed {formatDate(guardian.confirmedAt)}</span>}
                  {guardian.inviteExpiresAt && <span>Link expires {formatDate(guardian.inviteExpiresAt)}</span>}
                </p>
              </div>
              {alertsOn && (
                <AlertChannelSelect
                  id={`alert-channel-${guardian.id}`}
                  label="Alerts"
                  value={guardian.alertChannel}
                  disabled={!guardian.phone || setAlertChannel.isPending}
                  onChange={(channel) => setAlertChannel.mutate({ guardianId: guardian.id, channel })}
                />
              )}
              <button
                type="button"
                className={DANGER_ICON_BUTTON}
                aria-label={`Remove ${guardian.firstName} ${guardian.lastName}`}
                onClick={() => setRemoving(guardian)}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <AddGuardianModal open={isAdding} studentId={studentId} onClose={() => setIsAdding(false)} />
      <ConfirmDialog
        open={removing !== null}
        onClose={() => setRemoving(null)}
        onConfirm={confirmRemove}
        title="Remove guardian"
        message={`${removing?.firstName ?? ""} will no longer see this pupil. Their account and any other children stay as they are.`}
        confirmLabel="Remove"
        loading={remove.isPending}
      />
    </section>
  );
};
