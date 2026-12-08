"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  GitBranch,
  GitCompareArrows,
  GitMerge,
  Kanban,
  Layers,
  LayoutGrid,
  ListChecks,
  Megaphone,
  MessageSquareText,
  Newspaper,
  PartyPopper,
  PieChart,
  Play,
  Plug,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wrench,
  X,
} from "lucide-react";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { copyText } from "@/lib/clipboard";
import type {
  AccessTierId,
  PlatformId,
  PracticeFile,
  RecipeItem,
  ResourceItem,
  SkillAsset,
  WorkedExample,
  WorkshopCategory,
  WorkshopLevel,
} from "@/lib/types";
import { AnnotatedPromptXRay } from "./AnnotatedPromptXRay";
import { ResourceRowMedia } from "./video";
import {
  ExamplePanel,
  PracticeFileLinks,
  RenameLabels,
  SelfCheck,
  TroubleshootingList,
} from "./learning-extras";
import { PlatformHelp } from "./PlatformHelp";

interface WorkRecipesProps {
  categories: WorkshopCategory[];
  recipes: RecipeItem[];
  resources: ResourceItem[];
  skills: SkillAsset[];
  selectedTierId: AccessTierId;
  watchedResourceIds: string[];
  onToggleWatched: (resourceId: string) => void;
  onOpenTranslator: (term?: string) => void;
  onJumpToSkill: (slug: string) => void;
  onJumpToPath: (pathId: string) => void;
  practiceFiles: PracticeFile[];
  examples: WorkedExample[];
  recipeStepChecks: Record<string, number[]>;
  /** True once saved progress has loaded from this browser (resume picks wait for it). */
  progressHydrated?: boolean;
  selfCheckAnswers?: Record<string, number>;
  onSelfCheckAnswer?: (
    lessonId: string,
    questionIndex: number,
    optionIndex: number
  ) => void;
  platform: PlatformId | null;
  onSelectPlatform: (platform: PlatformId) => void;
  onToggleRecipeStep: (
    recipeId: string,
    mode: "base" | "cowork" | "walkthrough",
    stepIndex: number
  ) => void;
}

const ICON_MAP: Record<string, typeof LayoutGrid> = {
  "layout-grid": LayoutGrid,
  "bar-chart": BarChart3,
  "book-open": BookOpen,
  megaphone: Megaphone,
  "pie-chart": PieChart,
  calculator: Calculator,
  briefcase: Briefcase,
  kanban: Kanban,
  "git-merge": GitMerge,
  "party-popper": PartyPopper,
  "git-compare": GitCompareArrows,
  "trending-up": TrendingUp,
  "message-square": MessageSquareText,
  scale: Scale,
  "clipboard-check": ClipboardCheck,
  "list-checks": ListChecks,
  newspaper: Newspaper,
  compass: Compass,
  "git-branch": GitBranch,
};

const DATA_HYGIENE_RULES = [
  "Keep your raw export untouched in a separate tab or folder.",
  "Scrub names, emails, and IDs before using external or free tools.",
  "Suppress survey subgroups under 5 (n < 5) and roll up single small groups.",
  "Check row counts, duplicates, blank cells, and text-as-numbers first.",
  "Verify at least one total, formula, or 10-row sample by hand.",
  "Separate fixed actuals from editable assumptions in every estimate.",
];

const LEVEL_META: Record<
  WorkshopLevel,
  { short: string; label: string; badgeClass: string }
> = {
  1: {
    short: "Basic",
    label: "Basic · Core habits",
    badgeClass:
      "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]",
  },
  2: {
    short: "Method",
    label: "Method · Methods & tool rules",
    badgeClass:
      "border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]",
  },
  3: {
    short: "System",
    label: "System · Multi-step & skills",
    badgeClass:
      "border border-[var(--accent-terracotta)]/35 bg-[var(--bg-amber-tint)] text-[var(--accent-terracotta-dark)]",
  },
};

type SectorPresetId =
  | "default"
  | "business"
  | "nonprofit"
  | "education"
  | "healthcare";

const SECTOR_PRESETS: { id: SectorPresetId; label: string }[] = [
  { id: "default", label: "Cedar Hollow (Practice Files)" },
  { id: "business", label: "Private Business" },
  { id: "nonprofit", label: "Nonprofit" },
  { id: "education", label: "Education" },
  { id: "healthcare", label: "Healthcare Admin" },
];

const GENERIC_COMPANION_SKILLS = new Set([
  "strategy-critic",
  "design-story-critic",
  "ai-council-validator",
  "skill-packager",
  "plan-before-build",
]);

const PRACTICE_EXAMPLE_PROMPT_RECIPES = new Set([
  "survey-explainer",
  "service-ticket-trends",
  "open-ended-feedback",
  "vendor-quote-comparison",
  "meeting-action-log",
]);

function getSectorAdaptationPrefix(preset: SectorPresetId): string {
  if (preset === "default") return "";
  const match = SECTOR_PRESETS.find((item) => item.id === preset);
  if (!match) return "";
  const phiGuard =
    preset === "healthcare"
      ? " Do not accept or request patient names, record numbers, or other protected health information (PHI, covered by HIPAA); if any appears, stop and tell me."
      : "";
  return `Context adaptation: Apply this workflow to my ${match.label} team using my own non-sensitive notes or data, keeping all safety rules, verification checks, and output structure intact.${phiGuard}\n\n`;
}

function adaptPromptForSector(text: string, preset: SectorPresetId): string {
  const prefix = getSectorAdaptationPrefix(preset);
  return prefix ? `${prefix}${text}` : text;
}

function SectorPresetSwitcher({
  sectorPreset,
  onSelectSector,
}: {
  sectorPreset: SectorPresetId;
  onSelectSector: (preset: SectorPresetId) => void;
}) {
  const activePreset = SECTOR_PRESETS.find((item) => item.id === sectorPreset);
  return (
    <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
          <Briefcase
            className="h-3.5 w-3.5 text-[var(--accent-teal)]"
            aria-hidden="true"
          />
          <span>Adapt prompt to my sector</span>
        </p>
        {sectorPreset !== "default" && activePreset && (
          <button
            type="button"
            onClick={() => onSelectSector("default")}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)] hover:opacity-85"
          >
            <span>Adapted for {activePreset.label}</span>
            <span className="underline underline-offset-2">(Reset)</span>
          </button>
        )}
      </div>

      <div
        role="group"
        aria-label="Adapt copied prompt to your sector"
        className="mt-2 flex flex-wrap gap-1.5"
      >
        {SECTOR_PRESETS.map((preset) => {
          const active = sectorPreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectSector(preset.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                active
                  ? "bg-[var(--accent-teal)] text-white"
                  : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {sectorPreset === "healthcare" && (
        <div
          role="alert"
          className="mt-2.5 flex items-start gap-2 rounded-xl border border-[var(--safety-red-ink)]/30 bg-[var(--safety-red-bg)] px-3 py-2 text-xs leading-relaxed text-[var(--safety-red-ink)]"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong className="font-semibold">
              Healthcare Admin safety rule:
            </strong>{" "}
            Never paste patient names, medical record numbers, visit notes, or
            any protected health information (PHI, covered by HIPAA) into an
            unapproved AI tool. The copied prompt also tells the AI to stop if
            PHI appears.
          </p>
        </div>
      )}

      <p className="mt-2 text-[11px] leading-relaxed text-[var(--ink-muted)]">
        Practice files use Cedar Hollow sample data; switching sector adapts the
        copied prompt for your own non-sensitive work.
      </p>
    </div>
  );
}

export function WorkRecipes({
  categories,
  recipes,
  resources,
  skills,
  selectedTierId,
  watchedResourceIds,
  onToggleWatched,
  onOpenTranslator,
  practiceFiles,
  examples,
  recipeStepChecks,
  progressHydrated = true,
  selfCheckAnswers: persistedSelfCheckAnswers,
  onSelfCheckAnswer,
  platform,
  onSelectPlatform,
  onToggleRecipeStep,
}: WorkRecipesProps) {
  const defaultMode: "base" | "cowork" =
    selectedTierId === "paid-suite" || selectedTierId === "cowork-agents"
      ? "cowork"
      : "base";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<"all" | WorkshopLevel>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showDataRules, setShowDataRules] = useState<boolean>(false);
  const [showQuickSummary, setShowQuickSummary] = useState<boolean>(false);
  const [showStep2Files, setShowStep2Files] = useState<boolean>(false);
  const [quickSummaryMode, setQuickSummaryMode] = useState<"base" | "cowork">(
    defaultMode
  );
  const [activeWalkthroughId, setActiveWalkthroughId] = useState<string | null>(
    null
  );
  const [walkthroughStepIdx, setWalkthroughStepIdx] = useState<number>(0);
  const [showStoryReminder, setShowStoryReminder] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [sectorPreset, setSectorPreset] = useState<SectorPresetId>("default");
  const [showMovedNotice, setShowMovedNotice] = useState<boolean>(false);
  const [localSelfCheckAnswers, setLocalSelfCheckAnswers] = useState<
    Record<string, number>
  >({});
  const didMountRef = useRef(false);
  const recipeStepChecksRef = useRef(recipeStepChecks);
  recipeStepChecksRef.current = recipeStepChecks;
  const activeWalkthroughIdRef = useRef(activeWalkthroughId);
  activeWalkthroughIdRef.current = activeWalkthroughId;
  // Set when a ?recipe= link opens a walkthrough before saved progress loads,
  // so the resume step can be picked again once it does.
  const pendingResumeRef = useRef<{ recipeId: string; stepIdx: number } | null>(
    null
  );

  const effectiveSelfCheckAnswers =
    persistedSelfCheckAnswers ?? localSelfCheckAnswers;

  function getFirstUncheckedStepIdx(recipeId: string): number {
    const target = recipes.find((r) => r.id === recipeId);
    if (!target) return 0;
    const checked = recipeStepChecksRef.current[`${recipeId}:walkthrough`] ?? [];
    const total = target.walkthroughSteps.length;
    if (checked.length === 0 || checked.length >= total) return 0;
    for (let i = 0; i < total; i += 1) {
      if (!checked.includes(i)) return i;
    }
    return 0;
  }

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const populatedCategories = useMemo(
    () =>
      categories.filter((cat) =>
        recipes.some((r) => r.category === cat.id)
      ),
    [categories, recipes]
  );

  const [showAllWorkshops, setShowAllWorkshops] = useState(false);

  const RECOMMENDED_STARTER_IDS = [
    "meeting-action-log",
    "training",
    "dashboard",
    "event-flyer",
    "project-charter-raci",
    "vendor-quote-comparison",
  ];

  const isFilteringCatalog =
    selectedCategory !== "all" ||
    selectedLevel !== "all" ||
    Boolean(searchQuery.trim());

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return recipes.filter((r) => {
      // When searching, search across all categories and levels so matching recipes are never hidden
      if (!q && selectedCategory !== "all" && r.category !== selectedCategory) {
        return false;
      }
      if (!q && selectedLevel !== "all" && r.level !== selectedLevel) {
        return false;
      }
      if (!q) return true;
      const catLabel = categoryMap.get(r.category)?.label ?? "";
      const haystack = [
        r.title,
        r.tagline,
        r.bestFor,
        r.dataHabitBadge,
        catLabel,
        LEVEL_META[r.level].label,
        ...r.deliverables,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [recipes, selectedCategory, selectedLevel, searchQuery, categoryMap]);

  const displayedRecipes = useMemo(() => {
    if (isFilteringCatalog || showAllWorkshops) return filteredRecipes;
    const starterSet = new Set(RECOMMENDED_STARTER_IDS);
    const ordered = RECOMMENDED_STARTER_IDS.map((id) =>
      filteredRecipes.find((r) => r.id === id)
    ).filter((r): r is RecipeItem => Boolean(r));
    return ordered.length > 0
      ? ordered
      : filteredRecipes.filter((r) => starterSet.has(r.id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredRecipes, isFilteringCatalog, showAllWorkshops]);

  // Post-render scroll-to-top fix for recipe walkthrough navigation
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [activeWalkthroughId, walkthroughStepIdx]);

  const practiceMap = new Map(practiceFiles.map((f) => [f.id, f]));
  const exampleMap = new Map(examples.map((e) => [e.id, e]));
  const resourceMap = new Map(resources.map((r) => [r.id, r]));
  const skillMap = new Map(skills.map((s) => [s.slug, s]));

  async function copyRaw(key: string, text: string) {
    await copyText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  }

  async function copySkill(
    key: string,
    skill?: SkillAsset,
    preset: SectorPresetId = sectorPreset
  ) {
    if (!skill) return;
    await copyRaw(key, adaptPromptForSector(skill.copyPromptText, preset));
  }

  const searchParams = useSearchParams();
  const recipeParam = searchParams.get("recipe");

  // Sync bookmarkable ?recipe=<id> URL parameter (covers top nav clicks, links, and browser Back/Forward)
  useEffect(() => {
    if (recipeParam && recipes.some((r) => r.id === recipeParam)) {
      setShowMovedNotice(false);
      if (activeWalkthroughIdRef.current !== recipeParam) {
        const resumeIdx = getFirstUncheckedStepIdx(recipeParam);
        setSectorPreset("default");
        setShowStep2Files(false);
        setActiveWalkthroughId(recipeParam);
        setWalkthroughStepIdx(resumeIdx);
        pendingResumeRef.current = progressHydrated
          ? null
          : { recipeId: recipeParam, stepIdx: resumeIdx };
      }
    } else {
      // An old or mistyped ?recipe= link: say so instead of silently showing the catalog.
      setShowMovedNotice(Boolean(recipeParam));
      if (recipeParam) setShowAllWorkshops(true);
      setSectorPreset("default");
      setShowStep2Files(false);
      setActiveWalkthroughId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recipeParam, recipes]);

  // Once saved progress loads, re-pick the resume step for a deep-linked
  // walkthrough, but only if the learner has not moved off the opening step.
  useEffect(() => {
    if (!progressHydrated) return;
    const pending = pendingResumeRef.current;
    pendingResumeRef.current = null;
    if (!pending || activeWalkthroughIdRef.current !== pending.recipeId) return;
    setWalkthroughStepIdx((current) =>
      current === pending.stepIdx
        ? getFirstUncheckedStepIdx(pending.recipeId)
        : current
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progressHydrated]);

  useEffect(() => {
    function onPopState() {
      setSectorPreset("default");
      setShowStep2Files(false);
      const requested = new URLSearchParams(window.location.search).get("recipe");
      if (requested && recipes.some((r) => r.id === requested)) {
        setActiveWalkthroughId(requested);
        setWalkthroughStepIdx(getFirstUncheckedStepIdx(requested));
      } else {
        setActiveWalkthroughId(null);
      }
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recipes]);

  function startWalkthrough(recipeId: string) {
    const resumeIdx = getFirstUncheckedStepIdx(recipeId);
    setSectorPreset("default");
    setActiveWalkthroughId(recipeId);
    setWalkthroughStepIdx(resumeIdx);
    setShowStoryReminder(false);
    setShowQuickSummary(false);
    setShowStep2Files(false);
    setQuickSummaryMode(defaultMode);
    const url = new URL(window.location.href);
    url.searchParams.delete("step");
    url.searchParams.set("recipe", recipeId);
    window.history.pushState(null, "", url.toString());
  }

  function closeWalkthrough() {
    setSectorPreset("default");
    setShowStep2Files(false);
    setActiveWalkthroughId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("recipe");
    window.history.pushState(null, "", url.toString());
  }

  // FOCUSED 4-STEP WORKSHOP WALKTHROUGH VIEW
  if (activeWalkthroughId) {
    const recipe = recipes.find((r) => r.id === activeWalkthroughId);
    const guidedSteps = recipe?.walkthroughSteps ?? [];
    const currentStep = guidedSteps[walkthroughStepIdx];

    if (recipe && currentStep) {
      const Icon = (recipe.icon && ICON_MAP[recipe.icon]) || LayoutGrid;
      const recipeStory = recipe.story;
      const categoryLabel = categoryMap.get(recipe.category)?.label;
      const matchingSkill = skillMap.get(recipe.matchingSkillSlug);
      const recipePracticeFiles = (recipe.practiceFileIds ?? [])
        .map((id) => practiceMap.get(id))
        .filter((f): f is PracticeFile => Boolean(f));
      const recipeAnswerKeys = (recipe.answerKeyFileIds ?? [])
        .map((id) => practiceMap.get(id))
        .filter((f): f is PracticeFile => Boolean(f));
      const example = recipe.exampleId
        ? exampleMap.get(recipe.exampleId)
        : undefined;
      const troubleshooting = recipe.troubleshooting ?? [];
      const featuredVideos = recipe.featuredResourceIds
        .map((id) => resourceMap.get(id))
        .filter((r): r is ResourceItem => Boolean(r));
      const checkedSteps = recipeStepChecks[`${recipe.id}:walkthrough`] ?? [];
      const isStepChecked = checkedSteps.includes(walkthroughStepIdx);
      const isFinalStep = walkthroughStepIdx === guidedSteps.length - 1;
      const pct = Math.round(
        ((walkthroughStepIdx + 1) / guidedSteps.length) * 100
      );
      const quickSummaryBullets =
        quickSummaryMode === "base"
          ? recipe.startInBaseChat
          : recipe.upgradeToCowork;

      return (
        <section id="recipes" className="py-10 sm:py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            {/* Top bar: Return to catalog + progress */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={closeWalkthrough}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All {recipes.length} workshops</span>
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
                <span>
                  Step {walkthroughStepIdx + 1} of {guidedSteps.length}
                </span>
                <span className="text-[var(--ink-muted)]">·</span>
                <span className="inline-flex items-center gap-1 text-[var(--accent-teal-dark)]">
                  <Clock className="h-3.5 w-3.5" />
                  {recipe.timeEstimate}
                </span>
              </div>
            </div>

            {/* Workshop Walkthrough Header & Step Pills */}
            <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta)]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal)]">
                    {categoryLabel ? `${categoryLabel} · ` : ""}4-Step Workshop
                  </p>
                  <h1 className="text-2xl font-semibold text-[var(--ink-primary)]">
                    {recipe.title}
                  </h1>
                  <p className="mt-0.5 text-xs font-medium text-[var(--accent-teal-dark)]">
                    Data &amp; verification habit: {recipe.dataHabitBadge}
                  </p>
                </div>
              </div>

              {/* Data Safety Tier Banner */}
              {recipe.safetyLevel === "green" ? (
                <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-[var(--safety-green-bg)] px-3.5 py-2 text-xs text-[var(--safety-green-ink)]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    <strong className="font-semibold">
                      Green tier · Public / Safe data
                    </strong>{" "}
                    · Practice files are 100% synthetic and safe in any tool.
                  </span>
                </div>
              ) : (
                <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-[var(--safety-yellow-bg)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--safety-yellow-ink)]">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <div>
                    <p className="font-semibold">
                      Yellow tier · Redact real names in real work (practice files are safe)
                    </p>
                    <p className="mt-0.5">
                      {recipePracticeFiles.length === 1
                        ? "The included Cedar Hollow practice file is 100% synthetic and safe to use anywhere."
                        : "The included Cedar Hollow practice files are 100% synthetic and safe to use anywhere."}{" "}
                      When running an equivalent internal workflow at work, use
                      an approved work account and redact personal names,
                      emails, and IDs first.
                    </p>
                  </div>
                </div>
              )}

              {/* Stackable Lego Blocks Strip */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    LEVEL_META[recipe.level].badgeClass
                  }`}
                >
                  <Layers className="h-3 w-3" />
                  <span>
                    Checklist depth: {LEVEL_META[recipe.level].label}
                  </span>
                </span>
                {recipe.legoBlocks && recipe.legoBlocks.buildsOn.length > 0 && (
                  <span className="text-[11px] text-[var(--ink-secondary)]">
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      Builds on:
                    </strong>{" "}
                    {recipe.legoBlocks.buildsOn.join(" + ")}
                  </span>
                )}
                {recipe.legoBlocks && recipe.legoBlocks.newBlocks.length > 0 && (
                  <span className="text-[11px] text-[var(--accent-teal-dark)]">
                    <strong className="font-semibold">New block:</strong>{" "}
                    {recipe.legoBlocks.newBlocks.join(" + ")}
                  </span>
                )}
              </div>

              {/* Progress bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-warm-tint)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-terracotta)] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>

              {/* Scenario Setup (expanded on Step 1; tidy toggle on Steps 2-4) */}
              {recipeStory &&
                (walkthroughStepIdx === 0 || showStoryReminder ? (
                  <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 p-4 text-xs leading-relaxed">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[var(--ink-primary)]">
                        <strong className="font-semibold text-[var(--accent-terracotta-dark)]">
                          The scenario:
                        </strong>{" "}
                        {recipeStory.scenario}
                      </p>
                      {walkthroughStepIdx > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowStoryReminder(false)}
                          className="shrink-0 font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                        >
                          Hide
                        </button>
                      )}
                    </div>
                    <p className="mt-1.5 text-[var(--ink-secondary)]">
                      <strong className="font-semibold text-[var(--accent-teal-dark)]">
                        Why this beats a one-off prompt:
                      </strong>{" "}
                      {recipeStory.whyThisBeatsPlainChat}
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setShowStoryReminder(true)}
                      className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                    >
                      {recipe.wave === 0
                        ? "Show Cedar Hollow scenario reminder"
                        : "Show scenario reminder"}
                    </button>
                  </div>
                ))}

              {/* Optional Base Chat vs. Cowork 3-Bullet Cheat Sheet */}
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setShowQuickSummary((prev) => !prev)}
                  aria-expanded={showQuickSummary}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  <span>
                    {showQuickSummary
                      ? "Hide 3-bullet Base Chat / Cowork overview"
                      : "Want the 3-bullet Base Chat vs. Cowork overview?"}
                  </span>
                  {showQuickSummary ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>

                {showQuickSummary && (
                  <div className="mt-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        aria-pressed={quickSummaryMode === "base"}
                        onClick={() => setQuickSummaryMode("base")}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          quickSummaryMode === "base"
                            ? "bg-[var(--ink-primary)] text-white"
                            : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        Base Chat (Free)
                      </button>
                      <button
                        type="button"
                        aria-pressed={quickSummaryMode === "cowork"}
                        onClick={() => setQuickSummaryMode("cowork")}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          quickSummaryMode === "cowork"
                            ? "bg-[var(--accent-teal)] text-white"
                            : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        Cowork / Agent
                      </button>
                    </div>
                    <ol className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                      {quickSummaryBullets.map((line, i) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="font-semibold text-[var(--accent-terracotta-dark)]">
                            {i + 1}.
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>

              {/* Clickable step tabs */}
              <div
                role="tablist"
                onKeyDown={onTabListKeyDown}
                aria-label={`${recipe.title} walkthrough steps`}
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {guidedSteps.map((s, idx) => {
                  const active = idx === walkthroughStepIdx;
                  const done = checkedSteps.includes(idx);
                  return (
                    <button
                      key={s.stepNumber}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      tabIndex={active ? 0 : -1}
                      onClick={() => setWalkthroughStepIdx(idx)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                        active
                          ? "border-[var(--accent-terracotta)] bg-[var(--bg-warm-tint)] font-semibold text-[var(--accent-terracotta-dark)] ring-1 ring-[var(--accent-terracotta)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-1">
                        <span>Step {s.stepNumber}</span>
                        {done && (
                          <Check className="h-3.5 w-3.5 text-[var(--safety-green-ink)]" />
                        )}
                      </span>
                      <span className="mt-0.5 line-clamp-2 font-medium text-[var(--ink-primary)]">
                        {s.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Guided Step Body */}
            <div className="editorial-card mt-5 p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-sage-tint)] px-3 py-0.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                  Step {currentStep.stepNumber} of {guidedSteps.length}
                  {isStepChecked && (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Done</span>
                    </>
                  )}
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)]">
                  {currentStep.title}
                </h3>
              </div>

              {/* Plain-Language "What this means" */}
              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                  What this means in plain language
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {currentStep.whatThisMeans}
                </p>
              </div>

              {/* Exact micro-steps */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  Do this right now
                </p>
                <ol className="mt-3 space-y-3.5">
                  {currentStep.howToDoIt.map((item, i) => (
                    <li
                      key={item.action}
                      className="flex items-start gap-3 text-sm text-[var(--ink-primary)]"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--bg-sage-tint)] text-xs font-bold text-[var(--accent-teal-dark)]">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="leading-relaxed font-medium text-[var(--ink-primary)]">
                          {item.action}
                        </p>
                        <p className="mt-1 rounded-lg bg-[var(--bg-warm-tint)]/55 px-2.5 py-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          <strong className="font-semibold text-[var(--accent-terracotta-dark)]">
                            Why:
                          </strong>{" "}
                          {item.why}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <RenameLabels
                className="mt-4"
                texts={[
                  currentStep.whatThisMeans,
                  ...currentStep.howToDoIt.map((i) => i.action),
                ]}
              />

              {currentStep.quickTip && (
                <p className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-xs text-[var(--ink-secondary)]">
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    Tip:
                  </strong>{" "}
                  {currentStep.quickTip}
                </p>
              )}

              {/* Contextual Tools Right Inside the Step */}
              {currentStep.showPracticeFiles && recipePracticeFiles.length > 0 && (
                <div className="mt-6">
                  <PracticeFileLinks
                    files={recipePracticeFiles}
                    label={
                      recipePracticeFiles.length === 1
                        ? "Download this workshop's practice file (fictional, safe to use):"
                        : "Download this workshop's practice files (fictional, safe to use):"
                    }
                  />
                </div>
              )}

              {/* Compact collapsible practice files strip on Step 2 so files stay handy when pasting/attaching */}
              {currentStep.showSkillPrompt &&
                !currentStep.showPracticeFiles &&
                recipePracticeFiles.length > 0 && (
                  <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                    <button
                      type="button"
                      onClick={() => setShowStep2Files((prev) => !prev)}
                      aria-expanded={showStep2Files}
                      className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-teal-dark)]"
                    >
                      <span>
                        Workshop practice{" "}
                        {recipePracticeFiles.length === 1 ? "file" : "files"} (
                        {recipePracticeFiles.length}) · Quick download or copy
                        text
                      </span>
                      {showStep2Files ? (
                        <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                      )}
                    </button>
                    {showStep2Files && (
                      <div className="border-t border-[var(--border-subtle)] px-3.5 py-3">
                        <PracticeFileLinks
                          files={recipePracticeFiles}
                          label="Attach or copy text from your practice files (fictional, safe to use):"
                        />
                      </div>
                    )}
                  </div>
                )}

              {currentStep.showAnswerKeys && recipeAnswerKeys.length > 0 && (
                <div className="mt-6 rounded-xl border border-[var(--accent-teal)]/30 bg-[var(--bg-sage-tint)]/45 p-4">
                  <PracticeFileLinks
                    files={recipeAnswerKeys}
                    label="Check your numbers against the Answer Key:"
                  />
                </div>
              )}

              {(currentStep.showSkillPrompt || currentStep.showPlatformHelp) &&
                (recipe.capabilities?.length ?? 0) > 0 && (
                  <PlatformHelp
                    className="mt-6"
                    platform={platform}
                    onSelectPlatform={onSelectPlatform}
                    capabilities={recipe.capabilities ?? []}
                    notes={recipe.platformNotes}
                  />
                )}

              {currentStep.showSkillPrompt &&
                (recipe.annotatedPrompt || matchingSkill) && (
                  <SectorPresetSwitcher
                    sectorPreset={sectorPreset}
                    onSelectSector={setSectorPreset}
                  />
                )}

              {currentStep.showSkillPrompt &&
                (recipe.annotatedPrompt ? (
                  <AnnotatedPromptXRay
                    annotatedPrompt={
                      sectorPreset === "default"
                        ? recipe.annotatedPrompt
                        : {
                            ...recipe.annotatedPrompt,
                            starterPrompt: adaptPromptForSector(
                              recipe.annotatedPrompt.starterPrompt,
                              sectorPreset
                            ),
                          }
                    }
                    matchingSkill={
                      matchingSkill && sectorPreset !== "default"
                        ? {
                            ...matchingSkill,
                            copyPromptText: adaptPromptForSector(
                              matchingSkill.copyPromptText,
                              sectorPreset
                            ),
                          }
                        : matchingSkill
                    }
                    onOpenTranslator={onOpenTranslator}
                  />
                ) : (
                  matchingSkill && (
                    <div className="mt-4 rounded-2xl border border-[var(--accent-terracotta)]/35 bg-[var(--bg-canvas)] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                        Your ready-to-paste prompt ({matchingSkill.plainTitle})
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                        Click Copy below, then paste straight into Copilot Chat,
                        ChatGPT, Claude, or Gemini. Using Cowork or a supported
                        workspace? Download the{" "}
                        <code className="font-mono">SKILL.md</code> file
                        instead.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            copySkill(`wt-${recipe.id}`, matchingSkill)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                            copiedKey === `wt-${recipe.id}`
                              ? "bg-[var(--safety-green-ink)] text-white"
                              : "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
                          }`}
                        >
                          {copiedKey === `wt-${recipe.id}` ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Copied Prompt! Now paste it in chat</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy {matchingSkill.plainTitle} Prompt</span>
                            </>
                          )}
                        </button>

                        <a
                          href={matchingSkill.downloadUrl}
                          download={`${matchingSkill.slug}-SKILL.md`}
                          title="Download reusable checklist instructions (.md)"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                          <span>Checklist (.md)</span>
                        </a>

                        <a
                          href={matchingSkill.zipUrl}
                          download={`${matchingSkill.slug}.zip`}
                          title="Download ready-to-upload ZIP bundle for Claude or Copilot Cowork"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                          <span>ZIP Bundle</span>
                        </a>
                      </div>
                    </div>
                  )
                ))}

              {!currentStep.showSkillPrompt && currentStep.copyPrompt && (
                <SectorPresetSwitcher
                  sectorPreset={sectorPreset}
                  onSelectSector={setSectorPreset}
                />
              )}

              {currentStep.copyPrompt && (
                <div className="mt-4 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-canvas)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        {currentStep.copyPromptLabel ?? "Copyable follow-up prompt"}
                      </p>
                      {sectorPreset !== "default" && (
                        <button
                          type="button"
                          onClick={() => setSectorPreset("default")}
                          className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)] hover:opacity-85"
                        >
                          Adapted for{" "}
                          {
                            SECTOR_PRESETS.find((p) => p.id === sectorPreset)
                              ?.label
                          }{" "}
                          (Reset)
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        copyRaw(
                          `step-prompt-${recipe.id}-${currentStep.stepNumber}`,
                          adaptPromptForSector(
                            currentStep.copyPrompt ?? "",
                            sectorPreset
                          )
                        )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        copiedKey ===
                        `step-prompt-${recipe.id}-${currentStep.stepNumber}`
                          ? "bg-[var(--safety-green-ink)] text-white"
                          : "bg-[var(--accent-teal)] text-white hover:bg-[var(--accent-teal-dark)]"
                      }`}
                    >
                      {copiedKey ===
                      `step-prompt-${recipe.id}-${currentStep.stepNumber}` ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy prompt</span>
                        </>
                      )}
                    </button>
                  </div>
                  {sectorPreset !== "default" &&
                    PRACTICE_EXAMPLE_PROMPT_RECIPES.has(recipe.id) && (
                      <p className="mt-2 rounded-lg border border-[var(--accent-ochre)]/30 bg-[var(--safety-yellow-bg)] px-3 py-2 text-[11px] leading-relaxed text-[var(--safety-yellow-ink)]">
                        This follow-up prompt uses Cedar Hollow practice-file
                        examples. Replace the bracketed/example numbers with
                        your own findings when adapting.
                      </p>
                    )}
                  <div className="mt-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--ink-primary)]">
                    {sectorPreset !== "default" && (
                      <p className="mb-2 border-b border-[var(--border-subtle)] pb-2 font-medium text-[var(--accent-teal-dark)]">
                        {getSectorAdaptationPrefix(sectorPreset).trim()}
                      </p>
                    )}
                    <p>{currentStep.copyPrompt}</p>
                  </div>
                </div>
              )}

              {currentStep.showWorkedExample && example && (
                <div className="mt-6">
                  <ExamplePanel example={example} />
                </div>
              )}

              {currentStep.showCompanionSkills &&
                recipe.companionSkillSlugs.length > 0 && (
                  <div className="mt-6 rounded-xl border border-[var(--accent-teal)]/30 bg-[var(--bg-sage-tint)]/55 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        Polish &amp; Review (Repeat Anytime to Strengthen Your Draft)
                      </p>
                      {sectorPreset !== "default" &&
                        recipe.companionSkillSlugs.some(
                          (slug) => !GENERIC_COMPANION_SKILLS.has(slug)
                        ) && (
                          <button
                            type="button"
                            onClick={() => setSectorPreset("default")}
                            className="rounded-full bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)] border border-[var(--accent-teal)]/30 hover:opacity-85"
                          >
                            Adapted for{" "}
                            {
                              SECTOR_PRESETS.find((p) => p.id === sectorPreset)
                                ?.label
                            }{" "}
                            (Reset)
                          </button>
                        )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                      {recipeStory?.whyPolishMatters ??
                        "Paste your draft into one of these review checklists to catch blind spots from another perspective before sharing."}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {recipe.companionSkillSlugs.map((slug) => {
                        const compSkill = skillMap.get(slug);
                        if (!compSkill) return null;
                        const copied = copiedKey === `comp-${slug}`;
                        const effectivePreset = GENERIC_COMPANION_SKILLS.has(slug)
                          ? "default"
                          : sectorPreset;
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() =>
                              copySkill(`comp-${slug}`, compSkill, effectivePreset)
                            }
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[var(--safety-green-ink)]" />
                                <span>Copied {compSkill.plainTitle}!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                                <span>Copy {compSkill.plainTitle}</span>
                              </>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

              {currentStep.showSafetyAndFixes && (
                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-2.5 rounded-xl bg-[var(--safety-yellow-bg)] p-4 text-xs leading-relaxed text-[var(--safety-yellow-ink)]">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong className="font-semibold">
                        Safety &amp; Quality Check:
                      </strong>{" "}
                      {recipe.safetyCheck}
                    </span>
                  </div>

                  {recipe.scaleUp && (
                    <div className="rounded-2xl border border-[var(--accent-teal)]/30 bg-[var(--bg-canvas)] p-4 sm:p-5">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        <Layers className="h-3.5 w-3.5" />
                        <span>Go Further &amp; Own It (Beyond Copy-Paste)</span>
                      </p>
                      <div className="mt-3 grid gap-3 md:grid-cols-3">
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs">
                          <p className="font-semibold text-[var(--accent-terracotta-dark)]">
                            1. Adapt It Yourself Next Time
                          </p>
                          <ul className="mt-1.5 space-y-1.5 leading-relaxed text-[var(--ink-secondary)]">
                            {recipe.scaleUp.adaptPromptSwaps.map((swap) => (
                              <li key={swap} className="flex items-start gap-1.5">
                                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-terracotta)]" />
                                <span>{swap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs">
                          <p className="font-semibold text-[var(--accent-teal-dark)]">
                            2. Save or Author Your Own Skill
                          </p>
                          <p className="mt-1.5 leading-relaxed text-[var(--ink-secondary)]">
                            {recipe.scaleUp.authorYourOwnSkill}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenTranslator("Skill")}
                            className="mt-2 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                          >
                            How SKILL.md works →
                          </button>
                        </div>

                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs">
                          <p className="inline-flex items-center gap-1 font-semibold text-[var(--ink-primary)]">
                            <Plug className="h-3.5 w-3.5 text-[var(--accent-ochre)]" />
                            <span>3. Connect Tools Next (Optional, IT-Approved)</span>
                          </p>
                          <p className="mt-1.5 leading-relaxed text-[var(--ink-secondary)]">
                            {recipe.scaleUp.connectToolsNext}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenTranslator("Connector")}
                            className="mt-2 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                          >
                            App Keycards &amp; MCP →
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {recipe.selfCheck && recipe.selfCheck.length > 0 && (
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        Quick Data-Habit Check (Optional)
                      </p>
                      <SelfCheck
                        idPrefix={`recipe-${recipe.id}`}
                        questions={recipe.selfCheck}
                        answers={Object.fromEntries(
                          recipe.selfCheck
                            .map((_, idx) => [
                              idx,
                              effectiveSelfCheckAnswers[`recipe-${recipe.id}:${idx}`],
                            ])
                            .filter(([, val]) => val !== undefined)
                        )}
                        onAnswer={(qIdx, oIdx) => {
                          if (onSelfCheckAnswer) {
                            onSelfCheckAnswer(`recipe-${recipe.id}`, qIdx, oIdx);
                          } else {
                            setLocalSelfCheckAnswers((prev) => ({
                              ...prev,
                              [`recipe-${recipe.id}:${qIdx}`]: oIdx,
                            }));
                          }
                        }}
                      />
                    </div>
                  )}

                  {troubleshooting.length > 0 && (
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                      <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                        When it goes wrong
                      </p>
                      <TroubleshootingList notes={troubleshooting} />
                    </div>
                  )}

                  {featuredVideos.length > 0 && (
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                        Related tool tutorials (optional)
                      </p>
                      <ul className="mt-2.5 space-y-2.5">
                        {featuredVideos.map((vid) => {
                          const watched = watchedResourceIds.includes(vid.id);
                          return (
                            <li
                              key={vid.id}
                              className="flex items-start justify-between gap-2 text-xs"
                            >
                              <a
                                href={vid.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-start gap-2.5 text-[var(--ink-primary)] hover:text-[var(--accent-teal-dark)]"
                              >
                                <ResourceRowMedia resource={vid} />
                                <span>
                                  <strong className="font-semibold group-hover:underline">
                                    {vid.title}
                                  </strong>{" "}
                                  <span className="text-[var(--ink-muted)]">
                                    ({vid.creator}
                                    {vid.duration ? ` · ${vid.duration}` : ""})
                                  </span>
                                  <ExternalLink className="ml-1 inline h-3 w-3 text-[var(--ink-muted)]" />
                                </span>
                              </a>
                              <button
                                type="button"
                                aria-pressed={watched}
                                onClick={() => onToggleWatched(vid.id)}
                                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                  watched
                                    ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                                    : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                                }`}
                              >
                                {watched ? "✓ Watched" : "Done?"}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                      <RenameLabels
                        className="mt-2.5"
                        texts={featuredVideos.map((v) => v.title)}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* "What you should have now" self-check */}
              <div className="mt-6 rounded-xl border border-[#c7dfc9] bg-[var(--safety-green-bg)]/60 p-4 text-xs text-[var(--safety-green-ink)]">
                <strong className="font-semibold">
                  {isFinalStep
                    ? "You're finished when:"
                    : "You're ready for the next step when:"}
                </strong>{" "}
                {currentStep.whatYouShouldSee}
              </div>

              {/* Walkthrough Prev / Mark Done / Next / Finish Bar */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                <button
                  type="button"
                  disabled={walkthroughStepIdx === 0}
                  onClick={() =>
                    setWalkthroughStepIdx((i) => Math.max(0, i - 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)] disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous step</span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    aria-pressed={isStepChecked}
                    onClick={() =>
                      onToggleRecipeStep(
                        recipe.id,
                        "walkthrough",
                        walkthroughStepIdx
                      )
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isStepChecked
                        ? "bg-[var(--safety-green-ink)] text-white"
                        : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>
                      {isStepChecked ? "Step Complete" : "Mark Step Done"}
                    </span>
                  </button>

                  {!isFinalStep ? (
                    <button
                      type="button"
                      onClick={() => {
                        // Moving on counts as finishing this step.
                        if (!isStepChecked) {
                          onToggleRecipeStep(
                            recipe.id,
                            "walkthrough",
                            walkthroughStepIdx
                          );
                        }
                        setWalkthroughStepIdx((i) => i + 1);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                    >
                      <span>Next: Step {walkthroughStepIdx + 2}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <>
                      {recipe.relatedCoursePart && (
                        <Link
                          href={recipe.relatedCoursePart.href}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] px-4 py-2 text-xs font-semibold text-[var(--accent-teal-dark)] hover:bg-[var(--accent-teal)] hover:text-white"
                        >
                          <span>{recipe.relatedCoursePart.label}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          // Finishing marks every step not yet marked done.
                          guidedSteps.forEach((_, idx) => {
                            if (!checkedSteps.includes(idx)) {
                              onToggleRecipeStep(recipe.id, "walkthrough", idx);
                            }
                          });
                          closeWalkthrough();
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Finish &amp; Return to Workshops</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }
  }

  // COMPACT, SCANNABLE LEVEL A USE CASE CATALOG
  return (
    <section
      id="recipes"
      className="border-t border-[var(--border-subtle)] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
              Toolkit · {recipes.length} Everyday Office Workshops
            </p>
            <h1 className="mt-2 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
              Work Recipes
            </h1>
            <p className="mt-2.5 text-base text-[var(--ink-secondary)]">
              Pick a real office job below. Every workshop opens a focused
              4-step walkthrough with a safe practice file, copyable checklist,
              finished example, and one data-handling habit.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <button
              type="button"
              onClick={() => onOpenTranslator("Skill")}
              className="text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
            >
              Need a quick term lookup? Buzzword Translator →
            </button>
            <Link
              href="/videos?domain=office-productivity"
              className="text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
            >
              Prefer watching videos? Browse Video Directory →
            </Link>
          </div>
        </div>

        {showMovedNotice && (
          <div
            role="status"
            className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--accent-ochre)]/30 bg-[var(--safety-yellow-bg)] px-4 py-2.5 text-xs text-[var(--safety-yellow-ink)]"
          >
            <span>That link has moved. Showing all workshops instead.</span>
            <button
              type="button"
              onClick={() => setShowMovedNotice(false)}
              className="font-semibold underline underline-offset-2 hover:opacity-80"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Collapsible 1-Line Data-Handling Habits Bar */}
        <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <button
            type="button"
            onClick={() => setShowDataRules((prev) => !prev)}
            aria-expanded={showDataRules}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-teal-dark)]"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
              <span>
                6 Data-Handling Habits Used Across Every Workshop
              </span>
              <span className="hidden font-normal text-[var(--ink-muted)] sm:inline">
                (Never dump raw files into AI without a quick check first)
              </span>
            </span>
            {showDataRules ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
            )}
          </button>

          {showDataRules && (
            <ul className="grid gap-2 border-t border-[var(--border-subtle)] px-4 py-3.5 text-xs text-[var(--ink-secondary)] sm:grid-cols-2 lg:grid-cols-3">
              {DATA_HYGIENE_RULES.map((rule, idx) => (
                <li
                  key={rule}
                  className="flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--bg-sage-tint)] text-[10px] font-bold text-[var(--accent-teal-dark)]">
                    {idx + 1}
                  </span>
                  <span className="leading-snug text-[var(--ink-primary)]">
                    {rule}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Extensible Category Filter Pills + Keyword Search */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            onKeyDown={onTabListKeyDown}
            aria-label="Filter workshops by category"
            className={`flex flex-wrap gap-1.5 transition-opacity ${
              searchQuery.trim() ? "opacity-55" : ""
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={
                !searchQuery.trim() &&
                selectedCategory === "all" &&
                selectedLevel === "all" &&
                !showAllWorkshops
              }
              tabIndex={
                !searchQuery.trim() &&
                selectedCategory === "all" &&
                selectedLevel === "all" &&
                !showAllWorkshops
                  ? 0
                  : -1
              }
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setSelectedLevel("all");
                setShowAllWorkshops(false);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                !searchQuery.trim() &&
                selectedCategory === "all" &&
                selectedLevel === "all" &&
                !showAllWorkshops
                  ? "bg-[var(--ink-primary)] text-white"
                  : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              Starter Favorites ({RECOMMENDED_STARTER_IDS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={
                !searchQuery.trim() &&
                selectedCategory === "all" &&
                (showAllWorkshops || selectedLevel !== "all")
              }
              tabIndex={
                !searchQuery.trim() &&
                selectedCategory === "all" &&
                (showAllWorkshops || selectedLevel !== "all")
                  ? 0
                  : -1
              }
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setShowAllWorkshops(true);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                !searchQuery.trim() &&
                selectedCategory === "all" &&
                (showAllWorkshops || selectedLevel !== "all")
                  ? "bg-[var(--ink-primary)] text-white"
                  : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              All ({recipes.length})
            </button>
            {populatedCategories.map((cat) => {
              const count = recipes.filter((r) => r.category === cat.id).length;
              const active = !searchQuery.trim() && selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory(cat.id);
                    setShowAllWorkshops(true);
                    if (
                      selectedLevel !== "all" &&
                      !recipes.some(
                        (r) => r.category === cat.id && r.level === selectedLevel
                      )
                    ) {
                      setSelectedLevel("all");
                    }
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--accent-teal)] text-white"
                      : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search budgets, surveys, trackers..."
              aria-label="Search workshops"
              className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] py-1.5 pr-8 pl-9 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Complexity Level Filter Strip (Lego Blocks Ladder) */}
        <div
          className={`mt-3 flex flex-wrap items-center gap-1.5 text-xs transition-opacity ${
            searchQuery.trim() ? "opacity-55" : ""
          }`}
        >
          <span className="mr-1 inline-flex items-center gap-1 font-semibold text-[var(--ink-muted)]">
            <Layers className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span>Checklist depth:</span>
          </span>
          {(
            [
              { id: "all" as const, label: "All depths" },
              { id: 1 as const, label: LEVEL_META[1].label },
              { id: 2 as const, label: LEVEL_META[2].label },
              { id: 3 as const, label: LEVEL_META[3].label },
            ] as const
          ).map((lvl) => {
            const active = !searchQuery.trim() && selectedLevel === lvl.id;
            // Count within the selected category so a chip never promises results that are not there.
            const inCategory =
              selectedCategory === "all"
                ? recipes
                : recipes.filter((r) => r.category === selectedCategory);
            const count =
              lvl.id === "all"
                ? inCategory.length
                : inCategory.filter((r) => r.level === lvl.id).length;
            const isEmpty = count === 0 && !active;
            return (
              <button
                key={String(lvl.id)}
                type="button"
                aria-pressed={active}
                disabled={isEmpty}
                onClick={() => {
                  setSearchQuery("");
                  setSelectedLevel(lvl.id);
                  if (lvl.id !== "all") setShowAllWorkshops(true);
                }}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  active
                    ? "bg-[var(--accent-terracotta)] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] enabled:hover:border-[var(--accent-terracotta)] enabled:hover:text-[var(--ink-primary)]"
                }`}
              >
                {lvl.label} ({count})
              </button>
            );
          })}
        </div>

        {(selectedCategory !== "all" ||
          selectedLevel !== "all" ||
          searchQuery.trim()) && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
            <span>
              {searchQuery.trim()
                ? `Searching all ${recipes.length} workshops for "${searchQuery.trim()}" (category and level filters paused)`
                : selectedCategory !== "all" && categoryMap.get(selectedCategory)
                  ? categoryMap.get(selectedCategory)?.summary
                  : selectedLevel !== "all"
                    ? `Showing ${LEVEL_META[selectedLevel].short}-depth workshops`
                    : ""}
            </span>
            <span className="font-semibold text-[var(--ink-secondary)]">
              Showing {filteredRecipes.length} of {recipes.length} workshops
            </span>
          </div>
        )}

        {filteredRecipes.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
              No workshops match these filters
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Try clearing your search or switching back to All categories and
              All depths.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setSelectedLevel("all");
              }}
              className="mt-4 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white"
            >
              Show all {recipes.length} workshops
            </button>
          </div>
        ) : (
          <>
            {!isFilteringCatalog && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs">
                <div>
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {showAllWorkshops
                      ? `All ${recipes.length} Office Workshops`
                      : "Start Here · 6 Everyday Favorites"}
                  </span>
                  <span className="ml-2 text-[var(--ink-muted)]">
                    {showAllWorkshops
                      ? "Filter by category or checklist depth above anytime."
                      : "Curated starter workshops for meetings, job aids, dashboards, flyers, charters, and vendor quotes."}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllWorkshops((prev) => !prev)}
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-semibold text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
                >
                  {showAllWorkshops
                    ? "Show 6 starter favorites"
                    : `Browse all ${recipes.length} workshops →`}
                </button>
              </div>
            )}

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {displayedRecipes.map((recipe) => {
                const Icon = (recipe.icon && ICON_MAP[recipe.icon]) || LayoutGrid;
                const categoryLabel =
                  categoryMap.get(recipe.category)?.label ?? recipe.category;
                const matchingSkill = skillMap.get(recipe.matchingSkillSlug);
                const isCopied = copiedKey === recipe.id;
                const walkthroughCount = recipe.walkthroughSteps.length;
                const walkthroughChecks =
                  recipeStepChecks[`${recipe.id}:walkthrough`] ?? [];
                const completedCount = walkthroughChecks.length;
                const isCompleted = completedCount >= walkthroughCount;

                return (
                  <article
                    key={recipe.id}
                    id={`recipe-${recipe.id}`}
                    className="editorial-card editorial-card-interactive flex scroll-mt-28 flex-col justify-between p-5"
                  >
                    <div>
                      {/* Level + Category + Time + Progress Strip */}
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 ${
                              LEVEL_META[recipe.level].badgeClass
                            }`}
                          >
                            {LEVEL_META[recipe.level].short} depth
                          </span>
                          <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[var(--accent-terracotta-dark)]">
                            {categoryLabel}
                          </span>
                          {recipe.safetyLevel === "green" ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--safety-green-bg)] px-2.5 py-0.5 text-[var(--safety-green-ink)]">
                              <ShieldCheck className="h-3 w-3" />
                              <span>Green tier · Public / Safe data</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--safety-yellow-bg)] px-2.5 py-0.5 text-[var(--safety-yellow-ink)]">
                              <ShieldAlert className="h-3 w-3" />
                              <span>Yellow tier · Internal-style task</span>
                            </span>
                          )}
                          {completedCount > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[var(--safety-green-ink)]">
                              <Check className="h-3 w-3" />
                              {isCompleted
                                ? "Completed"
                                : `${completedCount}/${walkthroughCount} done`}
                            </span>
                          )}
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[var(--accent-teal-dark)]">
                          <Clock className="h-3 w-3" />
                          {recipe.timeEstimate}
                        </span>
                      </div>

                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold leading-snug text-[var(--ink-primary)] sm:text-xl">
                          {recipe.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {recipe.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Deliverables + Data Habit Summary */}
                    <div className="mt-3.5 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-[var(--ink-muted)]">
                          You build:
                        </span>
                        {recipe.deliverables.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-primary)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-[var(--ink-secondary)]">
                        <strong className="font-semibold text-[var(--accent-teal-dark)]">
                          Data habit:
                        </strong>{" "}
                        {recipe.dataHabitBadge}
                      </p>
                    </div>
                  </div>

                  {/* Primary CTA + Compact Secondary Skill Links */}
                  <div className="mt-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => startWalkthrough(recipe.id)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl bg-[var(--accent-terracotta)] px-4 py-2.5 text-left text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>
                          {isCompleted
                            ? `Review ${walkthroughCount}-step workshop`
                            : completedCount > 0
                              ? `Continue workshop (${completedCount}/${walkthroughCount} done)`
                              : `Start ${walkthroughCount}-step workshop`}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>

                    {(matchingSkill || recipe.relatedCoursePart) && (
                      <details className="group text-xs">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-1 font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] [&::-webkit-details-marker]:hidden">
                          <span>More options</span>
                          <ChevronDown
                            className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                          {matchingSkill ? (
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  copySkill(recipe.id, matchingSkill, "default")
                                }
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-semibold transition-colors ${
                                  isCopied
                                    ? "bg-[var(--safety-green-ink)] text-white"
                                    : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)] hover:text-[var(--ink-primary)]"
                                }`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="h-3 w-3" />
                                    <span>Copied prompt!</span>
                                  </>
                                ) : (
                                  <>
                                    <Wrench className="h-3 w-3 text-[var(--accent-terracotta)]" />
                                    <span>Copy checklist prompt</span>
                                  </>
                                )}
                              </button>

                              <a
                                href={matchingSkill.downloadUrl}
                                download={`${matchingSkill.slug}-SKILL.md`}
                                title="Download reusable checklist instructions (.md)"
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 font-semibold text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                              >
                                <Download className="h-3 w-3 text-[var(--accent-teal)]" />
                                <span>Checklist (.md)</span>
                              </a>

                              <a
                                href={matchingSkill.zipUrl}
                                download={`${matchingSkill.slug}.zip`}
                                title="Download ready-to-upload ZIP bundle for Claude or Copilot Cowork"
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 font-semibold text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                              >
                                <Download className="h-3 w-3 text-[var(--accent-teal)]" />
                                <span>ZIP</span>
                              </a>
                            </div>
                          ) : (
                            <span />
                          )}

                          {recipe.relatedCoursePart && (
                            <Link
                              href={recipe.relatedCoursePart.href}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-teal-dark)] hover:underline"
                            >
                              <Sparkles className="h-3 w-3" />
                              <span>{recipe.relatedCoursePart.label}</span>
                            </Link>
                          )}
                        </div>
                      </details>
                    )}
                  </div>
                </article>
              );
            })}
            </div>

            {!isFilteringCatalog && !showAllWorkshops && (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllWorkshops(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                >
                  <span>Browse all {recipes.length} office workshops</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
