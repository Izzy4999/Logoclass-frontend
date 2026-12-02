import { CheckCircle2, Circle, Lock } from "lucide-react";

import { CARD, SECONDARY_BUTTON } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import type { LearnerModule } from "@/types/academy";

interface LearnerModuleCardProps {
  module: LearnerModule;
  position: number;
  canComplete: boolean;
  pendingLessonId: string | undefined;
  onComplete: (lessonId: string) => void;
}

export const LearnerModuleCard = ({ module, position, canComplete, pendingLessonId, onComplete }: LearnerModuleCardProps) => (
  <section className={cn(CARD, "p-5", !module.unlocked && "opacity-70")} aria-label={module.title}>
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h3 className="text-sm font-semibold">
        <span className="mr-2 tabular-nums text-muted-foreground">{position}</span>
        {module.title}
      </h3>
      {module.unlocked ? (
        module.averageScore !== null && <span className="text-xs tabular-nums text-muted-foreground">Quiz average {module.averageScore}%</span>
      ) : (
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Lock className="h-3.5 w-3.5" /> {module.reason}
        </span>
      )}
    </div>
    <ul className="mt-3 divide-y divide-border">
      {module.lessons.map((lesson) => (
        <li key={lesson.id} className="flex items-center justify-between gap-3 py-2 text-sm">
          <span className="flex items-center gap-2">
            {lesson.completed ? <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-label="Completed" /> : <Circle className="h-4 w-4 text-muted-foreground" aria-hidden />}
            {lesson.title}
            {lesson.quizScore !== null && <span className="text-xs tabular-nums text-muted-foreground">quiz {Math.round(lesson.quizScore)}%</span>}
          </span>
          {module.unlocked && canComplete && !lesson.completed && (
            <button type="button" className={SECONDARY_BUTTON} disabled={pendingLessonId === lesson.id} onClick={() => onComplete(lesson.id)}>
              Mark complete
            </button>
          )}
        </li>
      ))}
      {module.lessons.length === 0 && <li className="py-2 text-sm text-muted-foreground">No lessons yet.</li>}
    </ul>
  </section>
);
