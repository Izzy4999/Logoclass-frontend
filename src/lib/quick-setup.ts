import type { QuickSetupForm } from "@/schemas/quick-setup";
import type { QuickSetupDefaults, QuickSetupInput, SchoolStageKey } from "@/types/academic";

/** Nigerian sessions run September to July; terms are spaced across it and the school edits the dates. */
const SESSION_START_MONTH = 8;
const TERM_MONTHS = [
  { start: [8, 7], end: [11, 18] },
  { start: [0, 11], end: [3, 9] },
  { start: [3, 26], end: [6, 23] },
] as const;
const DEFAULT_STAGES: SchoolStageKey[] = ["JUNIOR_SECONDARY", "SENIOR_SECONDARY"];
const DEFAULT_GRADE_PRESET = "WAEC";

const isoDate = (year: number, month: number, day: number): string =>
  new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);

/** The session running now, or the one about to start if the school year has ended. */
const sessionStartYear = (today: Date): number =>
  today.getMonth() >= SESSION_START_MONTH ? today.getFullYear() : today.getFullYear() - 1;

export const initialSetupForm = (defaults: QuickSetupDefaults, today = new Date()): QuickSetupForm => {
  const first = sessionStartYear(today);
  return {
    stages: DEFAULT_STAGES,
    arms: defaults.arms.join(", "),
    subjects: defaults.stages.flatMap((stage) =>
      (defaults.subjects[stage.key] ?? []).map((subject) => ({
        stage: stage.key,
        name: subject.name,
        category: subject.category,
        levels: subject.levels,
        selected: subject.category === "CORE",
      })),
    ),
    year: {
      name: `${first}/${first + 1}`,
      startDate: isoDate(first, TERM_MONTHS[0].start[0], TERM_MONTHS[0].start[1]),
      endDate: isoDate(first + 1, TERM_MONTHS[2].end[0], TERM_MONTHS[2].end[1]),
      terms: TERM_MONTHS.map((term, index) => {
        const year = index === 0 ? first : first + 1;
        return {
          name: defaults.termNames[index] ?? `Term ${index + 1}`,
          startDate: isoDate(year, term.start[0], term.start[1]),
          endDate: isoDate(year, term.end[0], term.end[1]),
        };
      }),
      currentTerm: 0,
    },
    gradePreset: DEFAULT_GRADE_PRESET,
    components: defaults.components.map((component) => ({ ...component })),
  };
};

/** "Primary 4–6" for a subject limited to some levels of its stage. */
export const levelRangeLabel = (levels: string[]): string => {
  const last = levels[levels.length - 1];
  return levels.length === 1 ? levels[0] : `${levels[0]}–${last.split(" ").pop()}`;
};

/** A one-letter arm reads as a section letter (A); a longer one keeps its own casing (Gold). */
const armLabel = (arm: string): string => (arm.length === 1 ? arm.toUpperCase() : arm);

export const splitArms = (arms: string): string[] => [
  ...new Set(
    arms
      .split(",")
      .map((arm) => armLabel(arm.trim().replace(/\s+/g, " ")))
      .filter(Boolean),
  ),
];

/** Mirrors the API: "Primary 1A" for letter arms, "Primary 1 Gold" for word arms, "Primary 1" with no arms. */
export const classNameOf = (level: string, arm: string | null): string => {
  if (!arm) return level;
  return arm.length === 1 ? `${level}${arm}` : `${level} ${arm}`;
};

/** Every class quick setup will create: each arm in each level, or one class per level when there are no arms. */
export const classNamesFor = (levels: string[], arms: string[]): string[] =>
  levels.flatMap((level) => (arms.length > 0 ? arms : [null]).map((arm) => classNameOf(level, arm)));

/** Only ticked subjects of ticked stages are sent; an empty grade preset means keep the school's own. */
export const toQuickSetupInput = (form: QuickSetupForm): QuickSetupInput => ({
  stages: form.stages,
  arms: splitArms(form.arms),
  subjects: form.subjects
    .filter((subject) => subject.selected && form.stages.includes(subject.stage))
    .map(({ stage, name, category, levels }) => ({ stage, name: name.trim(), category, levels })),
  academicYear: form.year,
  gradePreset: form.gradePreset || undefined,
  components: form.components,
});
