import raw from "./put-ai-to-work.json";
import type { CapabilityId } from "@/lib/types";

/**
 * "Put AI to Work": the section that follows the 4-part course.
 * Content lives in data/put-ai-to-work.json; this file adds types and helpers.
 * Internal working name: Activation (see docs/ACTIVATION_OUTLINE.md).
 */

export interface WorkDepartment {
  id: string;
  label: string;
}

export interface WorkShift {
  number: number;
  name: string;
  from: string;
  to: string;
  role: string;
  unitId: string;
}

export interface WorkPhase {
  number: number;
  name: string;
  role: string;
  does: string;
}

export interface WorkScreen {
  id: string;
  /** Screen number shown to learners, e.g. "1.3". */
  label: string;
  shortLabel: string;
  title: string;
  kind: "concept" | "pattern" | "capstone";
  /** Built-in diagram shown under the idea. */
  visual?: "shifts" | "phases";
  minutes: number;
  leaveWith: string;
  idea: string[];
  /** One fully worked Cedar Hollow example, with the prompt shown. */
  worked?: {
    intro: string;
    prompt: string;
    exampleId?: string;
    practiceFileIds: string[];
  };
  /** A brief instead of steps: the learner adapts the pattern to their own job. */
  brief: {
    goal: string;
    done: string[];
    checkpoints: string[];
    hints: string[];
  };
  coachGoal: string;
  coachFocus: string;
  /** The verification habit for this screen. */
  check: { title: string; steps: string[] };
  /** Short example per department id. */
  departments: Record<string, string>;
  capabilities: CapabilityId[];
  /** What to do if the learner's account lacks a needed feature. */
  fallback: string;
  skillSlug?: string;
  buildsOn: { label: string; href: string }[];
}

export interface WorkUnit {
  id: string;
  number: number;
  status: "live" | "coming";
  shortLabel: string;
  title: string;
  shiftNumber: number | null;
  summary: string;
  screens?: WorkScreen[];
  /** Screen titles for units that are not published yet. */
  comingScreens?: string[];
}

interface WorkData {
  checkedOn: string;
  departments: WorkDepartment[];
  shifts: WorkShift[];
  phases: WorkPhase[];
  coachPreamble: string;
  units: WorkUnit[];
}

const DATA = raw as unknown as WorkData;

export const WORK_ROUTE = "/put-ai-to-work";
export const WORK_DEPARTMENTS = DATA.departments;
export const WORK_SHIFTS = DATA.shifts;
export const WORK_PHASES = DATA.phases;
export const WORK_UNITS = DATA.units;
export const WORK_LIVE_UNITS = DATA.units.filter((u) => u.status === "live");
export const WORK_COMING_UNITS = DATA.units.filter((u) => u.status === "coming");
export const ALL_WORK_SCREENS: WorkScreen[] = WORK_LIVE_UNITS.flatMap(
  (u) => u.screens ?? []
);
export const WORK_SCREEN_TOTAL = ALL_WORK_SCREENS.length;

/** Progress is stored with the course's other concept screens, under this key. */
export function workProgressKey(screenId: string): string {
  return `work:${screenId}`;
}

export function countWorkScreensDone(completedAppSteps: string[]): number {
  return ALL_WORK_SCREENS.filter((s) =>
    completedAppSteps.includes(workProgressKey(s.id))
  ).length;
}

export function unitForScreen(screenId: string): WorkUnit {
  return (
    WORK_LIVE_UNITS.find((u) => u.screens?.some((s) => s.id === screenId)) ??
    WORK_LIVE_UNITS[0]
  );
}

/** Builds the copyable "coach me through this" prompt for a screen. */
export function buildCoachPrompt(screen: WorkScreen): string {
  return DATA.coachPreamble
    .replace("{goal}", screen.coachGoal)
    .replace("{done}", screen.brief.done.map((d) => `- ${d}`).join("\n"))
    .replace("{focus}", screen.coachFocus);
}
