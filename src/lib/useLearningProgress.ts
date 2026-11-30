"use client";

import { useCallback, useEffect, useState } from "react";
import type { AccessTierId } from "./types";

const STORAGE_KEY = "agentic-class:progress:v1";

export interface LearningProgressState {
  selectedTierId: AccessTierId;
  activePathId: string;
  completedLessonIds: string[];
  watchedResourceIds: string[];
  completedStages: number[];
  lastUpdatedAt: string | null;
}

const DEFAULT_STATE: LearningProgressState = {
  selectedTierId: "base-chat",
  activePathId: "path-foundations",
  completedLessonIds: [],
  watchedResourceIds: [],
  completedStages: [],
  lastUpdatedAt: null,
};

export function useLearningProgress() {
  const [state, setState] = useState<LearningProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
        setState({
          selectedTierId: parsed.selectedTierId ?? DEFAULT_STATE.selectedTierId,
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
          lastUpdatedAt: parsed.lastUpdatedAt ?? null,
        });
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

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    state,
    hydrated,
    setSelectedTierId,
    setActivePathId,
    toggleLesson,
    toggleWatchedResource,
    toggleStage,
    resetProgress,
  };
}
