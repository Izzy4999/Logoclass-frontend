import { Printer } from "lucide-react";
import { useParams } from "react-router-dom";

import { AcademicRecordSheet } from "@/components/academic-records/AcademicRecordSheet";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useTranscript } from "@/hooks/useTranscripts";
import { apiErrorMessage } from "@/lib/api-error";
import { SECONDARY_BUTTON } from "@/lib/form-styles";
import { formatDateTime } from "@/lib/utils";

const printPage = (): void => window.print();

const TranscriptViewPage = () => {
  const { id } = useParams<{ id: string }>();
  const transcript = useTranscript(id);

  return (
    <div className="space-y-5">
      <PageHeader
        title={transcript.data ? `Transcript, version ${transcript.data.version}` : "Transcript"}
        description={
          transcript.data
            ? `Issued ${formatDateTime(transcript.data.issuedAt)}. This copy never changes.${transcript.data.reason ? ` Reason: ${transcript.data.reason}` : ""}`
            : undefined
        }
        className="mb-0 print:hidden"
        action={
          <button type="button" onClick={printPage} className={SECONDARY_BUTTON}>
            <Printer className="h-4 w-4" /> Print
          </button>
        }
      />
      {transcript.isLoading && <Skeleton className="h-80 w-full" />}
      {transcript.isError && <p className="text-sm text-destructive">{apiErrorMessage(transcript.error, "This transcript could not be loaded.")}</p>}
      {transcript.data && <AcademicRecordSheet record={transcript.data.record} />}
    </div>
  );
};

export default TranscriptViewPage;
