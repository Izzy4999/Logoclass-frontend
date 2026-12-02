import { useState } from "react";

import { DeliveryForm } from "@/components/academy/DeliveryForm";
import { ModuleUnlockList } from "@/components/academy/ModuleUnlockList";
import { ProgrammeEnrolmentsTable } from "@/components/academy/ProgrammeEnrolmentsTable";
import { ProgrammePicker } from "@/components/academy/ProgrammePicker";
import PageHeader from "@/components/shared/PageHeader";
import { useAuth } from "@/hooks/useAuth";
import { useProgrammeDelivery } from "@/hooks/useProgrammeDelivery";

const AcademySetupPage = () => {
  const [unitId, setUnitId] = useState("");
  const delivery = useProgrammeDelivery(unitId);
  const { can } = useAuth();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Academy delivery"
        description="Set how a programme runs, when its modules open and what earns a certificate, and enrol learners."
        className="mb-0"
        action={<ProgrammePicker value={unitId} onChange={setUnitId} />}
      />
      {unitId && (
        <>
          <DeliveryForm unitId={unitId} />
          {can("MANAGE_LESSONS") && <ModuleUnlockList unitId={unitId} />}
          {delivery.data ? (
            <ProgrammeEnrolmentsTable unitId={unitId} mode={delivery.data.mode} />
          ) : (
            delivery.isSuccess && <p className="text-sm text-muted-foreground">Save the delivery settings before enrolling learners.</p>
          )}
        </>
      )}
    </div>
  );
};

export default AcademySetupPage;
