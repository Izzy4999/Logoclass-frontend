import { ScrollText } from "lucide-react";

import { AcademicRecordSheet } from "@/components/academic-records/AcademicRecordSheet";
import { TranscriptVersionList } from "@/components/academic-records/TranscriptVersionList";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useMyAcademicRecord } from "@/hooks/useMyAcademicRecord";
import { useTranscripts } from "@/hooks/useTranscripts";
import { apiErrorMessage } from "@/lib/api-error";

const MyTranscriptPage = () => {
  const record = useMyAcademicRecord();
  const transcripts = useTranscripts();

  return (
    <div className="space-y-5">
      <PageHeader title="GPA and transcript" description="Your GPA per semester and CGPA from published results." className="mb-0" />
      {record.isLoading && <Skeleton className="h-80 w-full" />}
      {record.isError && <p className="text-sm text-destructive">{apiErrorMessage(record.error, "Your record could not be loaded.")}</p>}
      {record.data &&
        (record.data.semesters.length === 0 ? (
          <EmptyState icon={ScrollText} title="No published results yet" description="Your GPA appears here once results are published." />
        ) : (
          <AcademicRecordSheet record={record.data} />
        ))}
      {transcripts.data && <TranscriptVersionList transcripts={transcripts.data} />}
    </div>
  );
};

export default MyTranscriptPage;
