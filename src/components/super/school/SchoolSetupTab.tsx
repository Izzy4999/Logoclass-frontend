import { ImportWorkspace } from "@/components/imports/ImportWorkspace";
import { SetupTargetProvider } from "@/components/setup/SetupTargetProvider";
import { SetupWizard } from "@/components/setup/SetupWizard";
import { Panel, PanelHeader } from "@/components/ui/Panel";

/** Platform staff set a school up for it: the same walkthrough and uploads the school sees, aimed at this school. */
export const SchoolSetupTab = ({ tenantId }: { tenantId: string }) => (
  <SetupTargetProvider tenantId={tenantId}>
    <div className="space-y-6">
      <Panel>
        <PanelHeader
          title="Setup walkthrough"
          description="Levels, classes, subjects, session and grading. Only what the school is missing is added. New classes get the school's first admin as class teacher."
        />
        <div className="px-5 pb-5 sm:px-6">
          <SetupWizard nextAction={<p className="text-sm text-muted-foreground">Upload the school's people below.</p>} />
        </div>
      </Panel>
      <section aria-labelledby="school-uploads-heading" className="space-y-3">
        <h2 id="school-uploads-heading" className="text-sm font-semibold text-foreground">Uploads for this school</h2>
        <ImportWorkspace />
      </section>
    </div>
  </SetupTargetProvider>
);
