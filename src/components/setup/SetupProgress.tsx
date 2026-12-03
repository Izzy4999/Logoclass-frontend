import { Loader2 } from "lucide-react";

const PARTS = ["Levels", "Class arms", "Subjects", "Session and terms", "Grades and assessment"] as const;

/** Shown while the single setup request runs; the parts are what that request creates, in order. */
export const SetupProgress = () => (
  <div role="status" aria-live="polite" className="flex flex-col items-center gap-5 py-14 text-center">
    <Loader2 className="h-8 w-8 animate-spin text-primary motion-reduce:animate-none" aria-hidden="true" />
    <div>
      <p className="text-lg font-semibold text-foreground">We are setting things up for you</p>
      <p className="mt-1 text-sm text-muted-foreground">This takes a few seconds. Please keep this page open.</p>
    </div>
    <ul className="space-y-1 text-sm text-muted-foreground">
      {PARTS.map((part) => <li key={part}>{part}</li>)}
    </ul>
  </div>
);
