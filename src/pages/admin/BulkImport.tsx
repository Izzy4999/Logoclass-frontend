import PageHeader from "@/components/shared/PageHeader";
import { ImportWorkspace } from "@/components/imports/ImportWorkspace";

const BulkImportPage = () => (
  <div className="space-y-6">
    <PageHeader
      title="Bulk import"
      description="Set up your school from spreadsheets: staff, subjects, classes, subject teachers, students and guardians, in that order. A file is imported only when every row is correct."
      className="mb-0"
    />
    <ImportWorkspace />
  </div>
);

export default BulkImportPage;
