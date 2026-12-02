import { useState } from "react";

import { AcademicRecordSheet } from "@/components/academic-records/AcademicRecordSheet";
import { IssueTranscriptForm } from "@/components/academic-records/IssueTranscriptForm";
import { StandingRuleForm } from "@/components/academic-records/StandingRuleForm";
import { StudentSearchSelect } from "@/components/academic-records/StudentSearchSelect";
import { TranscriptVersionList } from "@/components/academic-records/TranscriptVersionList";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useStudentAcademicRecord } from "@/hooks/useStudentAcademicRecord";
import { useTranscripts } from "@/hooks/useTranscripts";
import { apiErrorMessage } from "@/lib/api-error";

const TranscriptsPage = () => {
  const [studentId, setStudentId] = useState("");
  const record = useStudentAcademicRecord(studentId || undefined);
  const transcripts = useTranscripts(studentId || undefined);
  const { can, canAny } = useAuth();
  const canIssue = canAny(["PUBLISH_RESULTS", "CORRECT_RESULTS"]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="GPA and transcripts"
        description="Look up a student's GPA and CGPA from published results, and issue transcripts."
        className="mb-0"
        action={<StudentSearchSelect value={studentId} onChange={setStudentId} />}
      />
      {can("MANAGE_RESULTS") && <StandingRuleForm />}
      {record.isLoading && <Skeleton className="h-80 w-full" />}
      {record.isError && <p className="text-sm text-destructive">{apiErrorMessage(record.error, "The record could not be loaded.")}</p>}
      {record.data && <AcademicRecordSheet record={record.data} />}
      {studentId && transcripts.data && (
        <>
          {canIssue && record.data && record.data.semesters.length > 0 && (
            <IssueTranscriptForm studentId={studentId} isReissue={transcripts.data.length > 0} />
          )}
          <TranscriptVersionList transcripts={transcripts.data} />
        </>
      )}
    </div>
  );
};

export default TranscriptsPage;
