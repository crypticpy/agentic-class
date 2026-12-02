import type { CapabilityId } from "./types";

/**
 * A "guided section" is a post-course area made of units and screens, where each
 * screen gives an idea, one example, a brief instead of steps, a coach prompt and
 * a verification habit. Put AI to Work and Build Bigger Projects both use it.
 */

export interface SectionDepartment {
  id: string;
  label: string;
}

export interface SectionShift {
  number: number;
  name: string;
  from: string;
  to: string;
  role: string;
  unitId: string;
}

export interface SectionPhase {
  number: number;
  name: string;
  role: string;
  does: string;
}

/** One row of the "same idea, new name" table. */
export interface SectionTranslation {
  known: string;
  becomes: string;
  note: string;
}

export interface SectionImage {
  src: string;
  alt: string;
}

export interface SectionScreen {
  id: string;
  /** Screen number shown to learners, e.g. "1.3". */
  label: string;
  shortLabel: string;
  title: string;
  kind: "concept" | "pattern" | "capstone";
  /** Built-in diagram shown under the idea. */
  visual?: "shifts" | "phases" | "translations";
  /** Editorial infographic(s) shown inside "The idea". */
  images?: SectionImage[];
  minutes: number;
  leaveWith: string;
  idea: string[];
  /** One example with its prompt shown. */
  worked?: {
    intro: string;
    prompt: string;
    exampleId?: string;
    practiceFileIds: string[];
  };
  /** A brief instead of steps: the learner works out the route. */
  brief: {
    goal: string;
    done: string[];
    checkpoints: string[];
    hints: string[];
  };
  coachGoal: string;
  coachFocus: string;
  /** Plain-Language framework/rules from this screen injected into the Coach prompt so a fresh AI chat has full context. */
  coachContext: string;
  /** The verification habit for this screen. */
  check: { title: string; steps: string[] };
  /** Short example per department id. */
  departments: Record<string, string>;
  /** Chat-tool features this screen relies on (data/platform-map.json). */
  capabilities: CapabilityId[];
  /** Agent-tool topics this screen relies on (data/agent-tool-map.json). */
  toolTopics?: string[];
  /** What to do if the learner's account or tool lacks a needed feature. */
  fallback: string;
  skillSlug?: string;
  buildsOn: { label: string; href: string }[];
}

export interface SectionUnit {
  id: string;
  number: number;
  status: "live" | "coming";
  shortLabel: string;
  title: string;
  shiftNumber: number | null;
  summary: string;
  screens?: SectionScreen[];
  /** Screen titles for units that are not published yet. */
  comingScreens?: string[];
}

export interface SectionRaw {
  checkedOn: string;
  departments: SectionDepartment[];
  shifts?: SectionShift[];
  phases?: SectionPhase[];
  translations?: SectionTranslation[];
  coachPreamble: string;
  units: SectionUnit[];
}

export interface SectionConfig {
  route: string;
  /** Prefix for progress keys stored in completedAppSteps. */
  progressPrefix: string;
  title: string;
  eyebrow: string;
  /** Word used in the unit tabs before a unit's number, e.g. "Shift". */
  unitWord: string | null;
  welcome: {
    heading: string;
    hero?: SectionImage;
    points: { lead: string; text: string }[];
  };
  workedTitle: string;
  workedPromptLabel: string;
  briefIntro: string;
  coachIntro?: string;
  departmentsTitle: string;
  /** Text shown above the list of units that are not published yet. */
  comingIntro: string;
  /** Optional closing panel on the last screen. */
  whatNext?: { heading: string; text: string; href?: string; linkLabel?: string };
}

export interface GuidedSection extends SectionConfig {
  departments: SectionDepartment[];
  shifts: SectionShift[];
  phases: SectionPhase[];
  translations: SectionTranslation[];
  units: SectionUnit[];
  liveUnits: SectionUnit[];
  comingUnits: SectionUnit[];
  screens: SectionScreen[];
  screenTotal: number;
  progressKey: (screenId: string) => string;
  countDone: (completedAppSteps: string[]) => number;
  unitForScreen: (screenId: string) => SectionUnit;
  buildCoachPrompt: (screen: SectionScreen) => string;
}

export function createSection(raw: SectionRaw, config: SectionConfig): GuidedSection {
  const liveUnits = raw.units.filter((u) => u.status === "live");
  const comingUnits = raw.units.filter((u) => u.status === "coming");
  const screens = liveUnits.flatMap((u) => u.screens ?? []);
  const progressKey = (screenId: string) => `${config.progressPrefix}:${screenId}`;

  return {
    ...config,
    departments: raw.departments,
    shifts: raw.shifts ?? [],
    phases: raw.phases ?? [],
    translations: raw.translations ?? [],
    units: raw.units,
    liveUnits,
    comingUnits,
    screens,
    screenTotal: screens.length,
    progressKey,
    countDone: (completedAppSteps) =>
      screens.filter((s) => completedAppSteps.includes(progressKey(s.id))).length,
    unitForScreen: (screenId) =>
      liveUnits.find((u) => u.screens?.some((s) => s.id === screenId)) ?? liveUnits[0],
    buildCoachPrompt: (screen) => {
      const contextParts: string[] = [screen.coachContext.trim()];

      if (screen.visual === "shifts" && raw.shifts?.length) {
        contextParts.push(
          "The Five Levels of Working with AI used in this course:\n" +
            raw.shifts
              .map(
                (s) =>
                  `- Level ${s.number}: ${s.name} (${s.role}): from ${s.from.toLowerCase()} to ${s.to.toLowerCase()}.`
              )
              .join("\n")
        );
      }

      if (screen.visual === "phases" && raw.phases?.length) {
        contextParts.push(
          "The five consulting engagement phases used in this course:\n" +
            raw.phases
              .map((p) => `- Phase ${p.number}: ${p.name} (${p.role}): ${p.does}`)
              .join("\n")
        );
      }

      if (screen.visual === "translations" && raw.translations?.length) {
        contextParts.push(
          "How the chat habits from earlier in the course map to folder-based agent tools:\n" +
            raw.translations
              .map((t) => `- ${t.known} -> ${t.becomes}: ${t.note}`)
              .join("\n")
        );
      }

      return raw.coachPreamble
        .replace("{goal}", screen.coachGoal)
        .replace("{context}", contextParts.join("\n\n"))
        .replace(
          "{checkpoints}",
          screen.brief.checkpoints.map((c) => `- ${c}`).join("\n")
        )
        .replace("{done}", screen.brief.done.map((d) => `- ${d}`).join("\n"))
        .replace("{focus}", screen.coachFocus);
    },
  };
}
