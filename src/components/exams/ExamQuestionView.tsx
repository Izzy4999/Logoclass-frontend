import { cn } from "@/lib/utils";
import type { StudentExamQuestion } from "@/types/exam";

interface ExamQuestionViewProps {
  question: StudentExamQuestion;
  position: number;
  total: number;
  value: string;
  onChange: (value: string) => void;
}

const TRUE_FALSE = ["True", "False"];
const ANSWER_MAX_LENGTH = 5_000;

export const ExamQuestionView = ({ question, position, total, value, onChange }: ExamQuestionViewProps) => {
  const choices = question.type === "TRUE_FALSE" ? TRUE_FALSE : question.options ?? [];
  return (
    <fieldset>
      <legend className="text-[13px] font-medium text-muted-foreground">
        Question {position} of {total} · {question.marks} mark{question.marks === 1 ? "" : "s"}
      </legend>
      <p className="mt-2 font-display text-xl font-semibold leading-snug">{question.question}</p>
      {question.type === "SHORT_ANSWER" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={ANSWER_MAX_LENGTH}
          rows={4}
          aria-label="Your answer"
          className="mt-5 w-full rounded-lg border border-input bg-card px-3 py-2.5 text-[15px] focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/25"
        />
      ) : (
        <div className="mt-5 grid gap-2">
          {choices.map((choice, index) => (
            <label
              key={`${index}-${choice}`}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-[15px] transition-colors",
                value === choice ? "border-primary bg-primary/5" : "border-input hover:bg-accent",
              )}
            >
              <input
                type="radio"
                name={question.id}
                checked={value === choice}
                onChange={() => onChange(choice)}
                className="h-4 w-4 accent-[hsl(var(--primary))]"
              />
              {choice}
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
};
