"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { AccessTierId, AgentToolId, PlatformId } from "./types";

const STORAGE_KEY = "agentic-class:progress:v2";
/** Earlier saves are read once and carried forward; the old entry is left untouched. */
const LEGACY_STORAGE_KEYS = ["agentic-class:progress:v1"];
const LEGACY_BRIEF_NOTES_KEY = "ai-at-work-brief-notes-v1";

export interface ReadinessBriefNotes {
  topWorkflow: string;
  weeklyTimeReclaimed: string;
}

export interface LearningProgressState {
  selectedTierId: AccessTierId;
  /** Which AI assistant the learner uses; drives "on your platform" help. */
  platform: PlatformId | null;
  /** Which agent tool the learner picked in Build Bigger Projects. */
  agentTool: AgentToolId | null;
  activePathId: string;
  completedLessonIds: string[];
  watchedResourceIds: string[];
  completedStages: number[];
  /**
   * Checked screens and modules across the site. Keys are namespaced (`course-*`,
   * `work:`, `bridge:`, `lead:`, `guide:`), except Starter App screens, which keep
   * their original unprefixed ids so older saves still count.
   */
  completedAppSteps: string[];
  /** Checked recipe steps, keyed by `${recipeId}:${mode}` → step indexes. */
  recipeStepChecks: Record<string, number[]>;
  /** Learner's own notes, keyed by lesson id. */
  lessonNotes: Record<string, string>;
  /** Chosen option index, keyed by `${lessonId}:${questionIndex}`. */
  selfCheckAnswers: Record<string, number>;
  /** Optional reflection notes included in the 1-Page Readiness & Impact Brief. */
  briefNotes: ReadinessBriefNotes;
  /** Last screen the learner opened, keyed by course ("learn" or "app"), so resume can return there. */
  lastScreenIds: Record<string, string>;
  lastUpdatedAt: string | null;
}

const DEFAULT_STATE: LearningProgressState = {
  selectedTierId: "base-chat",
  platform: null,
  agentTool: null,
  activePathId: "path-foundations",
  completedLessonIds: [],
  watchedResourceIds: [],
  completedStages: [],
  completedAppSteps: [],
  recipeStepChecks: {},
  lessonNotes: {},
  selfCheckAnswers: {},
  briefNotes: {
    topWorkflow: "",
    weeklyTimeReclaimed: "",
  },
  lastScreenIds: {},
  lastUpdatedAt: null,
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Accepts a save from any version and fills in whatever it is missing. */
export function normalizeProgress(input: unknown): LearningProgressState {
  const parsed = isPlainObject(input)
    ? (input as Partial<LearningProgressState>)
    : {};
  const rawBriefNotes: Partial<Record<keyof ReadinessBriefNotes, unknown>> =
    isPlainObject(parsed.briefNotes)
      ? (parsed.briefNotes as Record<string, unknown>)
      : {};
  return {
    selectedTierId: parsed.selectedTierId ?? DEFAULT_STATE.selectedTierId,
    platform:
      parsed.platform &&
      ["copilot", "chatgpt", "claude", "gemini"].includes(parsed.platform)
        ? parsed.platform
        : null,
    agentTool:
      parsed.agentTool &&
      ["claude-code", "codex", "antigravity"].includes(parsed.agentTool)
        ? parsed.agentTool
        : null,
    activePathId: parsed.activePathId ?? DEFAULT_STATE.activePathId,
    completedLessonIds: Array.isArray(parsed.completedLessonIds)
      ? parsed.completedLessonIds
      : [],
    watchedResourceIds: Array.isArray(parsed.watchedResourceIds)
      ? parsed.watchedResourceIds
      : [],
    completedStages: Array.isArray(parsed.completedStages)
      ? parsed.completedStages
      : [],
    completedAppSteps: Array.isArray(parsed.completedAppSteps)
      ? parsed.completedAppSteps
      : [],
    recipeStepChecks: isPlainObject(parsed.recipeStepChecks)
      ? parsed.recipeStepChecks
      : {},
    lessonNotes: isPlainObject(parsed.lessonNotes) ? parsed.lessonNotes : {},
    selfCheckAnswers: isPlainObject(parsed.selfCheckAnswers)
      ? parsed.selfCheckAnswers
      : {},
    briefNotes: {
      topWorkflow:
        typeof rawBriefNotes.topWorkflow === "string"
          ? rawBriefNotes.topWorkflow
          : "",
      weeklyTimeReclaimed:
        typeof rawBriefNotes.weeklyTimeReclaimed === "string"
          ? rawBriefNotes.weeklyTimeReclaimed
          : "",
    },
    lastScreenIds: isPlainObject(parsed.lastScreenIds)
      ? Object.fromEntries(
          Object.entries(parsed.lastScreenIds).filter(
            (entry): entry is [string, string] => typeof entry[1] === "string"
          )
        )
      : {},
    lastUpdatedAt: parsed.lastUpdatedAt ?? null,
  };
}

/*
 * One shared progress store for the whole page. Every component that calls
 * useLearningProgress() (the page player, the header bar, the My Saved Progress
 * dialog) reads and writes the same copy, so a reset, restore, or note typed in
 * one place shows up everywhere at once. Other open tabs follow along through
 * the browser's `storage` event.
 */
interface ProgressSnapshot {
  state: LearningProgressState;
  hydrated: boolean;
}

const SERVER_SNAPSHOT: ProgressSnapshot = {
  state: DEFAULT_STATE,
  hydrated: false,
};

let snapshot: ProgressSnapshot = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function emit(next: ProgressSnapshot) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

/** Reads the saved progress once per page load, carrying older saves forward. */
function hydrateStore() {
  if (snapshot.hydrated || typeof window === "undefined") return;
  let restored = DEFAULT_STATE;
  try {
    let raw = window.localStorage.getItem(STORAGE_KEY);
    let fromLegacy = false;
    if (!raw) {
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        raw = window.localStorage.getItem(legacyKey);
        if (raw) {
          fromLegacy = true;
          break;
        }
      }
    }
    restored = raw ? normalizeProgress(JSON.parse(raw)) : DEFAULT_STATE;
    let migratedBriefNotes = false;
    if (
      restored.briefNotes.topWorkflow === "" &&
      restored.briefNotes.weeklyTimeReclaimed === ""
    ) {
      const legacyBriefRaw = window.localStorage.getItem(LEGACY_BRIEF_NOTES_KEY);
      if (legacyBriefRaw) {
        try {
          const legacyBrief = JSON.parse(legacyBriefRaw) as unknown;
          if (isPlainObject(legacyBrief)) {
            const topWorkflow =
              typeof legacyBrief.topWorkflow === "string"
                ? legacyBrief.topWorkflow
                : "";
            const weeklyTimeReclaimed =
              typeof legacyBrief.weeklyTimeReclaimed === "string"
                ? legacyBrief.weeklyTimeReclaimed
                : "";
            if (topWorkflow || weeklyTimeReclaimed) {
              restored = {
                ...restored,
                briefNotes: { topWorkflow, weeklyTimeReclaimed },
              };
              migratedBriefNotes = true;
            }
          }
        } catch {
          // Ignore malformed legacy brief notes
        }
      }
    }
    if (fromLegacy || migratedBriefNotes) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
    }
    if (migratedBriefNotes) {
      window.localStorage.removeItem(LEGACY_BRIEF_NOTES_KEY);
    }
  } catch {
    // Ignore storage read errors in restricted browsers
  }
  emit({ state: restored, hydrated: true });
}

/** Picks up a save, restore, or reset made in another tab of this browser. */
function handleStorageEvent(event: StorageEvent) {
  if (event.storageArea !== window.localStorage) return;
  if (event.key !== null && event.key !== STORAGE_KEY) return;
  let next = DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) next = normalizeProgress(JSON.parse(raw));
  } catch {
    // Keep the defaults if the other tab left something unreadable
  }
  emit({ state: next, hydrated: true });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("storage", handleStorageEvent);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function commit(next: LearningProgressState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  emit({ state: next, hydrated: true });
}

/** Applies a change on top of the saved progress (never on top of the empty defaults). */
function persist(
  updater: (prev: LearningProgressState) => LearningProgressState
) {
  hydrateStore();
  commit({
    ...updater(snapshot.state),
    lastUpdatedAt: new Date().toISOString(),
  });
}

function setSelectedTierId(tierId: AccessTierId, recommendedPathId?: string) {
  persist((prev) => ({
    ...prev,
    selectedTierId: tierId,
    activePathId: recommendedPathId ?? prev.activePathId,
  }));
}

function setPlatform(platform: PlatformId) {
  persist((prev) => ({ ...prev, platform }));
}

function setAgentTool(agentTool: AgentToolId) {
  persist((prev) => ({ ...prev, agentTool }));
}

function setActivePathId(pathId: string) {
  persist((prev) => ({ ...prev, activePathId: pathId }));
}

function toggleLesson(lessonId: string, resourceId?: string) {
  persist((prev) => {
    const exists = prev.completedLessonIds.includes(lessonId);
    const completedLessonIds = exists
      ? prev.completedLessonIds.filter((id) => id !== lessonId)
      : [...prev.completedLessonIds, lessonId];

    let watchedResourceIds = prev.watchedResourceIds;
    if (resourceId && !exists && !watchedResourceIds.includes(resourceId)) {
      watchedResourceIds = [...watchedResourceIds, resourceId];
    }

    return {
      ...prev,
      completedLessonIds,
      watchedResourceIds,
    };
  });
}

function toggleWatchedResource(resourceId: string) {
  persist((prev) => {
    const exists = prev.watchedResourceIds.includes(resourceId);
    return {
      ...prev,
      watchedResourceIds: exists
        ? prev.watchedResourceIds.filter((id) => id !== resourceId)
        : [...prev.watchedResourceIds, resourceId],
    };
  });
}

function toggleStage(stageNumber: number) {
  persist((prev) => {
    const exists = prev.completedStages.includes(stageNumber);
    return {
      ...prev,
      completedStages: exists
        ? prev.completedStages.filter((n) => n !== stageNumber)
        : [...prev.completedStages, stageNumber].sort((a, b) => a - b),
    };
  });
}

function toggleAppStep(stepId: string) {
  persist((prev) => {
    const exists = prev.completedAppSteps.includes(stepId);
    return {
      ...prev,
      completedAppSteps: exists
        ? prev.completedAppSteps.filter((id) => id !== stepId)
        : [...prev.completedAppSteps, stepId],
    };
  });
}

function toggleRecipeStep(
  recipeId: string,
  mode: "base" | "cowork" | "walkthrough",
  stepIndex: number
) {
  persist((prev) => {
    const key = `${recipeId}:${mode}`;
    const current = prev.recipeStepChecks[key] ?? [];
    const next = current.includes(stepIndex)
      ? current.filter((n) => n !== stepIndex)
      : [...current, stepIndex].sort((a, b) => a - b);
    return {
      ...prev,
      recipeStepChecks: { ...prev.recipeStepChecks, [key]: next },
    };
  });
}

function setLessonNote(lessonId: string, note: string) {
  persist((prev) => ({
    ...prev,
    lessonNotes: { ...prev.lessonNotes, [lessonId]: note },
  }));
}

function setSelfCheckAnswer(
  lessonId: string,
  questionIndex: number,
  optionIndex: number
) {
  persist((prev) => ({
    ...prev,
    selfCheckAnswers: {
      ...prev.selfCheckAnswers,
      [`${lessonId}:${questionIndex}`]: optionIndex,
    },
  }));
}

function setBriefNotes(patch: Partial<ReadinessBriefNotes>) {
  persist((prev) => ({
    ...prev,
    briefNotes: {
      topWorkflow:
        typeof patch.topWorkflow === "string"
          ? patch.topWorkflow
          : prev.briefNotes.topWorkflow,
      weeklyTimeReclaimed:
        typeof patch.weeklyTimeReclaimed === "string"
          ? patch.weeklyTimeReclaimed
          : prev.briefNotes.weeklyTimeReclaimed,
    },
  }));
}

/**
 * Remembers the last screen opened in a course so resume can return there.
 * A bookmark only: it does not change "last updated" or count as progress.
 * Call it from an effect or event handler, not during render.
 */
function setLastScreen(courseKey: "learn" | "app", screenId: string) {
  hydrateStore();
  const prev = snapshot.state;
  if (prev.lastScreenIds[courseKey] === screenId) return;
  commit({
    ...prev,
    lastScreenIds: { ...prev.lastScreenIds, [courseKey]: screenId },
  });
}

/** Replaces everything with a previously saved progress file. Returns false if it isn't one. */
function replaceProgress(input: unknown): boolean {
  if (!isPlainObject(input) || !Array.isArray(input.completedLessonIds)) {
    return false;
  }
  hydrateStore();
  commit(normalizeProgress(input));
  try {
    window.localStorage.removeItem(LEGACY_BRIEF_NOTES_KEY);
  } catch {
    // Ignore
  }
  return true;
}

function resetProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_BRIEF_NOTES_KEY);
    // Clear older saves too, so a reset doesn't get restored on the next visit
    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      window.localStorage.removeItem(legacyKey);
    }
  } catch {
    // Ignore
  }
  emit({ state: DEFAULT_STATE, hydrated: true });
}

export function useLearningProgress() {
  const { state, hydrated } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  // The server render and the first browser render both use the empty
  // defaults; saved progress is read after mount so the markup always matches.
  useEffect(() => {
    hydrateStore();
  }, []);

  return {
    state,
    hydrated,
    setSelectedTierId,
    setPlatform,
    setAgentTool,
    setActivePathId,
    toggleLesson,
    toggleWatchedResource,
    toggleStage,
    toggleAppStep,
    toggleRecipeStep,
    setLessonNote,
    setSelfCheckAnswer,
    setBriefNotes,
    setLastScreen,
    replaceProgress,
    resetProgress,
  };
}
