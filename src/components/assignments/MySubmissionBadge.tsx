import { mySubmissionLabel, mySubmissionTone } from "@/lib/assignments";
import { cn } from "@/lib/utils";
import type { MySubmission } from "@/types/assignment";

interface MySubmissionBadgeProps {
  submission: MySubmission | null;
  totalMarks: number | null;
}

export const MySubmissionBadge = ({ submission, totalMarks }: MySubmissionBadgeProps) => (
  <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold", mySubmissionTone(submission))}>
    {mySubmissionLabel(submission, totalMarks)}
  </span>
);
