import { useRef, type ChangeEvent } from "react";
import { Download, Upload } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { sheetProblems, useExamQuestionSheet } from "@/hooks/useExamQuestionSheet";
import { IMPORT_FILE_ACCEPT } from "@/lib/imports";

/** Download the exam's questions (or a blank template) as Excel, and add questions from a filled sheet. */
export const ExamQuestionSheetActions = ({ examId }: { examId: string }) => {
  const { download, upload } = useExamQuestionSheet(examId);
  const fileInput = useRef<HTMLInputElement>(null);
  const problems = sheetProblems(upload.error);

  const sendFile = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    // Cleared so choosing the same corrected file again still fires a change.
    event.target.value = "";
    if (file) upload.mutate(file);
  };

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={() => download.mutate()} disabled={download.isPending}>
          <Download aria-hidden="true" /> {download.isPending ? "Preparing…" : "Excel"}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => fileInput.current?.click()} disabled={upload.isPending}>
          <Upload aria-hidden="true" /> {upload.isPending ? "Adding…" : "Upload"}
        </Button>
        <input
          ref={fileInput}
          type="file"
          accept={IMPORT_FILE_ACCEPT}
          onChange={sendFile}
          className="sr-only"
          aria-label="Upload questions from an Excel or CSV file"
        />
      </div>
      {problems.length > 0 && (
        <ul className="max-h-40 w-full overflow-y-auto rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-xs text-destructive" aria-live="polite">
          {problems.map((problem) => (
            <li key={`${problem.line}-${problem.field}`}>
              Row {problem.line}, {problem.field.replaceAll("_", " ")}: {problem.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
