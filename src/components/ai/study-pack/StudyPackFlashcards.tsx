import { useState } from "react";
import { RotateCw } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Flashcard } from "@/types/study-pack";

const FlashcardButton = ({ card, index }: { card: Flashcard; index: number }) => {
  const [showBack, setShowBack] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setShowBack((v) => !v)}
      aria-pressed={showBack}
      aria-label={`Card ${index + 1}: ${showBack ? "answer" : "question"}. Press to turn over.`}
      className={cn(
        "group flex min-h-28 flex-col justify-between rounded-lg border p-4 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        showBack ? "border-primary/30 bg-primary/5" : "border-slate-200 bg-white hover:border-slate-300",
      )}
    >
      <span className={cn("leading-relaxed", showBack ? "text-foreground" : "font-medium")}>
        {showBack ? card.back : card.front}
      </span>
      <span className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground">
        <RotateCw className="h-3 w-3 transition-transform group-active:rotate-90" aria-hidden />
        {showBack ? "Answer" : "Turn over"}
      </span>
    </button>
  );
};

export const StudyPackFlashcards = ({ cards }: { cards: Flashcard[] }) => (
  <div>
    <h3 className="text-sm font-semibold">Flashcards</h3>
    <ul className="mt-2 grid gap-3 sm:grid-cols-2">
      {cards.map((card, i) => (
        <li key={`${i}-${card.front}`} className="grid">
          <FlashcardButton card={card} index={i} />
        </li>
      ))}
    </ul>
  </div>
);
