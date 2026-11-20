import { SCORE_CELL_CODE } from "@/lib/results";
import type { ResultGrid, ScoreEntry, ScoreValue } from "@/types/result";

const CELL_SEPARATOR = ":";
const CELL_ATTRIBUTE = "data-score-cell";

export const cellKey = (studentId: string, componentId: string): string =>
  `${studentId}${CELL_SEPARATOR}${componentId}`;

/** How a stored score reads in its cell: the number without trailing zeros, ABS or EX. */
export const cellText = (value: ScoreValue | undefined): string => {
  if (!value) return "";
  if (value.status === "SCORED") return value.score === null ? "" : String(Number(value.score));
  return SCORE_CELL_CODE[value.status];
};

export const gridCells = (grid: ResultGrid): Record<string, string> =>
  Object.fromEntries(
    grid.students.flatMap((student) =>
      grid.components.map((c) => [cellKey(student.studentId, c.id), cellText(student.scores[c.id])]),
    ),
  );

/** The entry a typed cell becomes, or null for an empty cell (nothing to save). */
export const entryOf = (key: string, raw: string): ScoreEntry | null => {
  const [studentId, componentId] = key.split(CELL_SEPARATOR);
  const value = raw.trim().toUpperCase();
  if (value === "") return null;
  if (value === SCORE_CELL_CODE.ABSENT) return { studentId, componentId, status: "ABSENT" };
  if (value === SCORE_CELL_CODE.EXEMPT) return { studentId, componentId, status: "EXEMPT" };
  return { studentId, componentId, status: "SCORED", score: value };
};

/** Server details name entries by index (`entries[3].score`); this maps them back to cells. */
export const cellOfDetail = (field: string, entries: readonly ScoreEntry[]): string | null => {
  const index = /^entries\[(\d+)\]/.exec(field)?.[1];
  const entry = index === undefined ? undefined : entries[Number(index)];
  return entry ? cellKey(entry.studentId, entry.componentId) : null;
};

export const cellAttributes = (row: number, column: number): Record<string, string> => ({
  [CELL_ATTRIBUTE]: `${row}${CELL_SEPARATOR}${column}`,
});

/** Up, Down and Enter move between rows of a column; Tab keeps its normal order and Left/Right stay with the caret. */
export const moveFocus = (row: number, column: number, key: string): boolean => {
  const target = {
    ArrowUp: [row - 1, column],
    ArrowDown: [row + 1, column],
    Enter: [row + 1, column],
  }[key];
  if (!target) return false;
  const next = document.querySelector<HTMLInputElement>(
    `[${CELL_ATTRIBUTE}="${target[0]}${CELL_SEPARATOR}${target[1]}"]`,
  );
  next?.focus();
  next?.select();
  return Boolean(next);
};
