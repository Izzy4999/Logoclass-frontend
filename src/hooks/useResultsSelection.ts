import { useSearchParams } from "react-router-dom";

import type { ClassTermKey, SheetKey } from "@/types/result";

const PARAM = { CLASS: "classId", TERM: "termId", SUBJECT: "subjectId", TAB: "tab" } as const;
export type ResultsTab = "scores" | "report-cards";
const DEFAULT_TAB: ResultsTab = "scores";

interface ResultsSelection {
  classId: string;
  termId: string;
  subjectId: string;
  tab: ResultsTab;
  classTerm: ClassTermKey | null;
  sheetKey: SheetKey | null;
  select: (changes: Partial<Record<"classId" | "termId" | "subjectId" | "tab", string>>) => void;
}

/** Class, term, subject and tab live in the address, so a link reopens the same sheet. */
export const useResultsSelection = (): ResultsSelection => {
  const [params, setParams] = useSearchParams();
  const classId = params.get(PARAM.CLASS) ?? "";
  const termId = params.get(PARAM.TERM) ?? "";
  const subjectId = params.get(PARAM.SUBJECT) ?? "";
  const tab = params.get(PARAM.TAB) === "report-cards" ? "report-cards" : DEFAULT_TAB;
  const classTerm = classId && termId ? { classId, termId } : null;
  return {
    classId,
    termId,
    subjectId,
    tab,
    classTerm,
    sheetKey: classTerm && subjectId ? { ...classTerm, subjectId } : null,
    select: (changes) =>
      setParams((current) => {
        const next = new URLSearchParams(current);
        Object.entries(changes).forEach(([key, value]) => {
          if (value) next.set(key, value);
          else next.delete(key);
        });
        return next;
      }),
  };
};
