"use client";

import { useCallback, useEffect, useState } from "react";
import type { AccessTierId, AgentToolId, PlatformId } from "./types";

const STORAGE_KEY = "agentic-class:progress:v2";
/** Earlier saves are read once and carried forward; the old entry is left untouched. */
const LEGACY_STORAGE_KEYS = ["agentic-class:progress:v1"];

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
  /** Checked screens on /build-an-app. */
  completedAppSteps: string[];
  /** Checked recipe steps, keyed by `${recipeId}:${mode}` → step indexes. */
  recipeStepChecks: Record<string, number[]>;
  /** Learner's own notes, keyed by lesson id. */
  lessonNotes: Record<string, string>;
  /** Chosen option index, keyed by `${lessonId}:${questionIndex}`. */
  selfCheckAnswers: Record<string, number>;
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
    lastUpdatedAt: parsed.lastUpdatedAt ?? null,
  };
}

export function useLearningProgress() {
  const [state, setState] = useState<LearningProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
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
      if (raw) {
        const restored = normalizeProgress(JSON.parse(raw));
        setState(restored);
        if (fromLegacy) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
        }
      }
    } catch {
      // Ignore storage read errors in restricted browsers
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback(
    (updater: (prev: LearningProgressState) => LearningProgressState) => {
      setState((prev) => {
        const next = {
          ...updater(prev),
          lastUpdatedAt: new Date().toISOString(),
        };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
    },
    []
  );

  const setSelectedTierId = useCallback(
    (tierId: AccessTierId, recommendedPathId?: string) => {
      persist((prev) => ({
        ...prev,
        selectedTierId: tierId,
        activePathId: recommendedPathId ?? prev.activePathId,
      }));
    },
    [persist]
  );

  const setPlatform = useCallback(
    (platform: PlatformId) => {
      persist((prev) => ({ ...prev, platform }));
    },
    [persist]
  );

  const setAgentTool = useCallback(
    (agentTool: AgentToolId) => {
      persist((prev) => ({ ...prev, agentTool }));
    },
    [persist]
  );

  const setActivePathId = useCallback(
    (pathId: string) => {
      persist((prev) => ({ ...prev, activePathId: pathId }));
    },
    [persist]
  );

  const toggleLesson = useCallback(
    (lessonId: string, resourceId?: string) => {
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
    },
    [persist]
  );

  const toggleWatchedResource = useCallback(
    (resourceId: string) => {
      persist((prev) => {
        const exists = prev.watchedResourceIds.includes(resourceId);
        return {
          ...prev,
          watchedResourceIds: exists
            ? prev.watchedResourceIds.filter((id) => id !== resourceId)
            : [...prev.watchedResourceIds, resourceId],
        };
      });
    },
    [persist]
  );

  const toggleStage = useCallback(
    (stageNumber: number) => {
      persist((prev) => {
        const exists = prev.completedStages.includes(stageNumber);
        return {
          ...prev,
          completedStages: exists
            ? prev.completedStages.filter((n) => n !== stageNumber)
            : [...prev.completedStages, stageNumber].sort((a, b) => a - b),
        };
      });
    },
    [persist]
  );

  const toggleAppStep = useCallback(
    (stepId: string) => {
      persist((prev) => {
        const exists = prev.completedAppSteps.includes(stepId);
        return {
          ...prev,
          completedAppSteps: exists
            ? prev.completedAppSteps.filter((id) => id !== stepId)
            : [...prev.completedAppSteps, stepId],
        };
      });
    },
    [persist]
  );

  const toggleRecipeStep = useCallback(
    (
      recipeId: string,
      mode: "base" | "cowork" | "walkthrough",
      stepIndex: number
    ) => {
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
    },
    [persist]
  );

  const setLessonNote = useCallback(
    (lessonId: string, note: string) => {
      persist((prev) => ({
        ...prev,
        lessonNotes: { ...prev.lessonNotes, [lessonId]: note },
      }));
    },
    [persist]
  );

  const setSelfCheckAnswer = useCallback(
    (lessonId: string, questionIndex: number, optionIndex: number) => {
      persist((prev) => ({
        ...prev,
        selfCheckAnswers: {
          ...prev.selfCheckAnswers,
          [`${lessonId}:${questionIndex}`]: optionIndex,
        },
      }));
    },
    [persist]
  );

  /** Replaces everything with a previously saved progress file. Returns false if it isn't one. */
  const replaceProgress = useCallback((input: unknown): boolean => {
    if (!isPlainObject(input) || !Array.isArray(input.completedLessonIds)) {
      return false;
    }
    const restored = normalizeProgress(input);
    setState(restored);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
    } catch {
      // Ignore storage quota errors
    }
    return true;
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      // Clear older saves too, so a reset doesn't get restored on the next visit
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        window.localStorage.removeItem(legacyKey);
      }
    } catch {
      // Ignore
    }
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
    replaceProgress,
    resetProgress,
  };
}
