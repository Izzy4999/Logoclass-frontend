import { useState } from "react";
import { Check, X } from "lucide-react";

import { cn } from "@/lib/utils";
import type { QuizQuestion } from "@/types/study-pack";

const optionTone = (index: number, chosen: number | null, answer: number): string => {
  if (chosen === null) return "border-slate-200 hover:border-slate-300 hover:bg-slate-50";
  if (index === answer) return "border-success/40 bg-success/10";
  if (index === chosen) return "border-destructive/40 bg-destructive/10";
  return "border-slate-100 text-muted-foreground";
};

/** One practice question: choosing an option shows whether it was right and why. */
const PracticeQuestion = ({ item, number }: { item: QuizQuestion; number: number }) => {
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  return (
    <li className="rounded-lg border border-slate-100 p-4">
      <p className="text-sm font-medium">
        <span className="tabular-nums text-muted-foreground">{number}. </span>
        {item.question}
      </p>
      <ul className="mt-3 space-y-2">
        {item.options.map((option, i) => (
          <li key={`${i}-${option}`}>
            <button
              type="button"
              disabled={answered}
              onClick={() => setChosen(i)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-default",
                optionTone(i, chosen, item.answerIndex),
              )}
            >
              <span className="flex-1">{option}</span>
              {answered && i === item.answerIndex && <Check className="h-4 w-4 text-success" aria-label="Correct answer" />}
              {answered && i === chosen && i !== item.answerIndex && (
                <X className="h-4 w-4 text-destructive" aria-label="Your answer" />
              )}
            </button>
          </li>
        ))}
      </ul>
      {answered && (
        <div className="mt-3 text-sm" aria-live="polite">
          <p className={cn("font-semibold", chosen === item.answerIndex ? "text-success" : "text-destructive")}>
            {chosen === item.answerIndex ? "Correct." : "Not quite."}
          </p>
          <p className="mt-1 leading-relaxed text-muted-foreground">{item.explanation}</p>
          <button type="button" onClick={() => setChosen(null)} className="mt-2 text-xs font-medium text-primary hover:underline">
            Try again
          </button>
        </div>
      )}
    </li>
  );
};

export const StudyPackQuiz = ({ questions }: { questions: QuizQuestion[] }) => (
  <div>
    <h3 className="text-sm font-semibold">Practice quiz</h3>
    <p className="mt-0.5 text-xs text-muted-foreground">For revision only; nothing is marked or recorded.</p>
    <ol className="mt-2 space-y-3">
      {questions.map((item, i) => (
        <PracticeQuestion key={`${i}-${item.question}`} item={item} number={i + 1} />
      ))}
    </ol>
  </div>
);
