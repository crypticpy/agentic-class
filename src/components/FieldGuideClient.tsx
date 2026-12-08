"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  ListTree,
  Printer,
  Scale,
  ShieldCheck,
  Telescope,
  Wrench,
} from "lucide-react";
import {
  GUIDE_CHAPTERS,
  GUIDE_CHECKED_ON,
  GUIDE_ENTRIES,
  GUIDE_ENTRY_TOTAL,
  GUIDE_ROUTE,
  OPTIONAL_CHAPTER_ID,
  buildTeachPrompt,
  chapterForEntry,
  guideProgressKey,
} from "@data/field-guide";
import {
  LEAD_GOVERN_MODULES,
  LEAD_GOVERN_MODULE_TOTAL,
  LEAD_GOVERN_TEMPLATE_TOTAL,
  LEGACY_TOPIC_TO_MODULE,
  pillarForModule,
} from "@data/lead-and-govern";
import type { SkillAsset } from "@/lib/types";
import { copyText } from "@/lib/clipboard";
import { assetUrl } from "@/lib/assetUrl";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { LeadGovernPlaybook } from "./LeadGovernPlaybook";
import { EditorialFigure } from "./EditorialDiagrams";
import { SiteFrame, type BreadcrumbItem } from "./SiteFrame";

type ActiveTab = "playbook" | "concepts";
type PlaybookFocusSection = "templates" | "cohort" | "spanish" | null;

interface ParsedRouteState {
  tab: ActiveTab;
  moduleId: string | null;
  topicId: string | null;
  focusSection: PlaybookFocusSection;
  /** Polite note shown when the URL held an unknown module, topic, or view. */
  notice?: string | null;
}

function focusSectionDomId(section: PlaybookFocusSection): string | null {
  if (section === "templates") return "leader-templates";
  if (section === "cohort") return "cohort-launch-kit";
  if (section === "spanish") return "spanish-handouts";
  return null;
}

const KNOWN_VIEWS = ["concepts", "templates", "cohort", "spanish"];

function legacyModuleFor(topic: string): string | null {
  return Object.prototype.hasOwnProperty.call(LEGACY_TOPIC_TO_MODULE, topic)
    ? LEGACY_TOPIC_TO_MODULE[topic]
    : null;
}

function routeDestinationLabel(route: ParsedRouteState): string {
  if (route.tab === "concepts") {
    const entry = route.topicId
      ? GUIDE_ENTRIES.find((e) => e.id === route.topicId)
      : null;
    return entry ? `the "${entry.title}" briefing` : "all AI Concepts briefings";
  }
  if (route.moduleId) {
    const leadModule = LEAD_GOVERN_MODULES.find((m) => m.id === route.moduleId);
    if (leadModule) return `Module ${leadModule.order}: ${leadModule.title}`;
  }
  if (route.focusSection === "templates") return "the Leader Templates";
  if (route.focusSection === "cohort") return "the 30-Day Team Cohort Launch Kit";
  if (route.focusSection === "spanish") return "the Spanish handouts";
  return "the Lead & Govern Playbook";
}

function resolveRoute(params: URLSearchParams): ParsedRouteState {
  const rawModule = params.get("module");
  const rawTopic = params.get("topic");
  const rawView = params.get("view");

  if (rawModule && LEAD_GOVERN_MODULES.some((m) => m.id === rawModule)) {
    return {
      tab: "playbook",
      moduleId: rawModule,
      topicId: null,
      focusSection: null,
    };
  }

  if (rawTopic) {
    const legacyModule = legacyModuleFor(rawTopic);
    if (legacyModule) {
      return {
        tab: "playbook",
        moduleId: legacyModule,
        topicId: null,
        focusSection: null,
      };
    }
    if (GUIDE_ENTRIES.some((e) => e.id === rawTopic)) {
      return {
        tab: "concepts",
        moduleId: null,
        topicId: rawTopic,
        focusSection: null,
      };
    }
  }

  if (rawView === "concepts") {
    return {
      tab: "concepts",
      moduleId: null,
      topicId: null,
      focusSection: null,
    };
  }

  if (
    rawView === "templates" ||
    rawView === "cohort" ||
    rawView === "spanish"
  ) {
    return {
      tab: "playbook",
      moduleId: null,
      topicId: null,
      focusSection: rawView,
    };
  }

  // An unknown ?topic= most likely pointed at a concept briefing.
  if (rawTopic && !rawModule) {
    return {
      tab: "concepts",
      moduleId: null,
      topicId: null,
      focusSection: null,
    };
  }

  return {
    tab: "playbook",
    moduleId: null,
    topicId: null,
    focusSection: null,
  };
}

function parseUrlParams(params: URLSearchParams): ParsedRouteState {
  const route = resolveRoute(params);
  const rawModule = params.get("module");
  const rawTopic = params.get("topic");
  const rawView = params.get("view");
  const hasUnknownParam =
    (!!rawModule && !LEAD_GOVERN_MODULES.some((m) => m.id === rawModule)) ||
    (!!rawTopic &&
      !legacyModuleFor(rawTopic) &&
      !GUIDE_ENTRIES.some((e) => e.id === rawTopic)) ||
    (!!rawView && !KNOWN_VIEWS.includes(rawView));
  return {
    ...route,
    notice: hasUnknownParam
      ? `That link has moved. Showing ${routeDestinationLabel(route)} instead.`
      : null,
  };
}

interface FieldGuideClientProps {
  templates: Record<string, string>;
  skills: SkillAsset[];
}

/**
 * Two-tab /field-guide workspace:
 * 1. Lead & Govern Playbook (default): 10 self-contained leadership & governance modules + 10 templates.
 * 2. AI Concepts Field Guide: plain-language briefings, foundations first and
 *    the optional tools chapter last.
 */
export function FieldGuideClient({ templates, skills }: FieldGuideClientProps) {
  const { state, hydrated, toggleAppStep } = useLearningProgress();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  const [routeState, setRouteState] = useState<ParsedRouteState>(() =>
    parseUrlParams(new URLSearchParams(searchKey))
  );
  const [copied, setCopied] = useState(false);
  const didMountRef = useRef(false);

  // Sync with Next.js URL params
  useEffect(() => {
    setRouteState(parseUrlParams(new URLSearchParams(searchKey)));
    setCopied(false);
  }, [searchKey]);

  useEffect(() => {
    function onPopState() {
      setRouteState(parseUrlParams(new URLSearchParams(window.location.search)));
      setCopied(false);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    function scrollToTargetOrHash(delayMs: number) {
      const targetId = focusSectionDomId(routeState.focusSection);
      if (targetId) {
        window.setTimeout(() => {
          document
            .getElementById(targetId)
            ?.scrollIntoView({ behavior: "smooth" });
        }, delayMs);
        return true;
      }
      const rawHash = window.location.hash.replace(/^#/, "");
      if (rawHash) {
        window.setTimeout(() => {
          const el = document.getElementById(rawHash);
          if (el) {
            const detailsEl =
              el.tagName === "DETAILS"
                ? (el as HTMLDetailsElement)
                : el.querySelector<HTMLDetailsElement>("details");
            if (detailsEl && rawHash === "compliance-crosswalk") {
              detailsEl.open = true;
            }
            el.scrollIntoView({ behavior: "smooth" });
          }
        }, delayMs);
        return true;
      }
      return false;
    }

    if (!didMountRef.current) {
      didMountRef.current = true;
      scrollToTargetOrHash(60);
      return;
    }
    if (scrollToTargetOrHash(40)) {
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [
    routeState.tab,
    routeState.moduleId,
    routeState.topicId,
    routeState.focusSection,
  ]);

  // Re-scroll when clicking a link to the currently active ?view=cohort/templates/spanish
  useEffect(() => {
    function onDocumentClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      try {
        const clickedUrl = new URL(anchor.href, window.location.href);
        if (clickedUrl.pathname !== window.location.pathname) return;
        const clickedView = clickedUrl.searchParams.get(
          "view"
        ) as PlaybookFocusSection;
        if (
          clickedView &&
          clickedView === routeState.focusSection &&
          routeState.tab === "playbook" &&
          !routeState.moduleId
        ) {
          const domId = focusSectionDomId(clickedView);
          if (domId) {
            window.setTimeout(() => {
              document
                .getElementById(domId)
                ?.scrollIntoView({ behavior: "smooth" });
            }, 20);
          }
        }
      } catch {
        // Ignore malformed URLs
      }
    }
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [routeState.focusSection, routeState.tab, routeState.moduleId]);

  function pushRoute(next: ParsedRouteState) {
    setRouteState(next);
    setCopied(false);
    const url = new URL(window.location.href);
    url.searchParams.delete("module");
    url.searchParams.delete("topic");
    url.searchParams.delete("view");
    url.hash = "";

    if (next.tab === "playbook") {
      if (next.moduleId) {
        url.searchParams.set("module", next.moduleId);
      } else if (next.focusSection) {
        url.searchParams.set("view", next.focusSection);
      }
    } else {
      if (next.topicId) {
        url.searchParams.set("topic", next.topicId);
      } else {
        url.searchParams.set("view", "concepts");
      }
    }
    window.history.pushState(null, "", url.toString());
  }

  function openModule(moduleId: string | null) {
    pushRoute({
      tab: "playbook",
      moduleId,
      topicId: null,
      focusSection: null,
    });
  }

  function focusTemplates() {
    pushRoute({
      tab: "playbook",
      moduleId: null,
      topicId: null,
      focusSection: "templates",
    });
  }

  function openConcept(topicId: string | null) {
    pushRoute({
      tab: "concepts",
      moduleId: null,
      topicId,
      focusSection: null,
    });
  }

  const isConceptRead = (id: string) =>
    state.completedAppSteps.includes(guideProgressKey(id));
  const conceptReadCount = GUIDE_ENTRIES.filter((e) =>
    isConceptRead(e.id)
  ).length;

  const conceptIndex = routeState.topicId
    ? GUIDE_ENTRIES.findIndex((e) => e.id === routeState.topicId)
    : -1;
  const conceptEntry = conceptIndex >= 0 ? GUIDE_ENTRIES[conceptIndex] : null;
  const conceptChapter = conceptEntry
    ? chapterForEntry(conceptEntry.id)
    : null;
  const prevConcept =
    conceptIndex > 0 ? GUIDE_ENTRIES[conceptIndex - 1] : null;
  const nextConcept =
    conceptIndex >= 0 && conceptIndex < GUIDE_ENTRIES.length - 1
      ? GUIDE_ENTRIES[conceptIndex + 1]
      : null;
  const nextChapter = nextConcept ? chapterForEntry(nextConcept.id) : null;
  const nextEntersOptional =
    !!nextChapter &&
    !!conceptChapter &&
    nextChapter.id === OPTIONAL_CHAPTER_ID &&
    conceptChapter.id !== OPTIONAL_CHAPTER_ID;

  const activeLeadModule = routeState.moduleId
    ? LEAD_GOVERN_MODULES.find((m) => m.id === routeState.moduleId) ?? null
    : null;
  const activeLeadPillar = activeLeadModule
    ? pillarForModule(activeLeadModule.id)
    : null;

  const checkedLabel = new Date(
    `${GUIDE_CHECKED_ON}T12:00:00`
  ).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const breadcrumbs: BreadcrumbItem[] = (() => {
    if (routeState.tab === "playbook") {
      if (activeLeadModule && activeLeadPillar) {
        return [
          { label: "Home", href: "/" },
          { label: "Lead & Govern", href: GUIDE_ROUTE },
          { label: activeLeadPillar.title },
          { label: activeLeadModule.title },
        ];
      }
      return [{ label: "Home", href: "/" }, { label: "Lead & Govern" }];
    }
    if (conceptEntry && conceptChapter) {
      return [
        { label: "Home", href: "/" },
        { label: "Lead & Govern", href: GUIDE_ROUTE },
        { label: "AI Concepts Field Guide", href: `${GUIDE_ROUTE}?view=concepts` },
        { label: conceptEntry.title },
      ];
    }
    return [
      { label: "Home", href: "/" },
      { label: "Lead & Govern", href: GUIDE_ROUTE },
      { label: "AI Concepts Field Guide" },
    ];
  })();

  return (
    <SiteFrame
      breadcrumbs={breadcrumbs}
      progressState={state}
      hydrated={hydrated}
      hideProgressBar
    >
      {({ openTranslator }) => (
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
          {/* Clean 2-Tab Boundary Switcher */}
          <div
            role="tablist"
            aria-label="Lead & Govern and AI Concepts sections"
            onKeyDown={onTabListKeyDown}
            className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-4 print:hidden"
          >
            <button
              id="fg-tab-playbook"
              type="button"
              role="tab"
              aria-selected={routeState.tab === "playbook"}
              aria-controls="fg-panel-playbook"
              tabIndex={routeState.tab === "playbook" ? 0 : -1}
              onClick={() => openModule(null)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                routeState.tab === "playbook"
                  ? "bg-[var(--accent-teal)] text-white shadow-xs"
                  : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Lead &amp; Govern Playbook</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${
                  routeState.tab === "playbook"
                    ? "bg-white/20 text-white"
                    : "bg-[var(--bg-canvas)] text-[var(--ink-muted)]"
                }`}
              >
                {LEAD_GOVERN_MODULE_TOTAL} modules · {LEAD_GOVERN_TEMPLATE_TOTAL}{" "}
                templates
              </span>
            </button>

            <button
              id="fg-tab-concepts"
              type="button"
              role="tab"
              aria-selected={routeState.tab === "concepts"}
              aria-controls="fg-panel-concepts"
              tabIndex={routeState.tab === "concepts" ? 0 : -1}
              onClick={() => openConcept(null)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                routeState.tab === "concepts"
                  ? "bg-[var(--accent-teal)] text-white shadow-xs"
                  : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>AI Concepts Field Guide</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${
                  routeState.tab === "concepts"
                    ? "bg-white/20 text-white"
                    : "bg-[var(--bg-canvas)] text-[var(--ink-muted)]"
                }`}
              >
                {GUIDE_ENTRY_TOTAL} briefings
              </span>
            </button>
          </div>

          {routeState.notice && (
            <p
              role="status"
              className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)] px-4 py-3 text-sm text-[var(--ink-primary)] print:hidden"
            >
              {routeState.notice}
            </p>
          )}

          {/* TAB 1: Lead & Govern Playbook */}
          {routeState.tab === "playbook" && (
            <div
              id="fg-panel-playbook"
              role="tabpanel"
              aria-labelledby="fg-tab-playbook"
            >
              <LeadGovernPlaybook
                activeModuleId={routeState.moduleId}
                templatesFocused={routeState.focusSection === "templates"}
                focusedSection={routeState.focusSection}
                onSelectModule={openModule}
                onFocusTemplates={focusTemplates}
                completedAppSteps={state.completedAppSteps}
                hydrated={hydrated}
                onToggleDone={toggleAppStep}
                openTranslator={openTranslator}
                templates={templates}
                skills={skills}
              />
            </div>
          )}

          {/* TAB 2: AI Concepts Field Guide (Index) */}
          {routeState.tab === "concepts" && !conceptEntry && (
            <div
              id="fg-panel-concepts"
              role="tabpanel"
              aria-labelledby="fg-tab-concepts"
              className="mt-6"
            >
              <div className="grid items-center gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    Plain-Language Reference · {GUIDE_ENTRY_TOTAL} Concept Briefings
                  </p>
                  <h1 className="mt-1 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    AI Concepts Field Guide
                  </h1>
                  <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                    Curious what people mean by agents, context, connectors,
                    sub-agents, orchestration, or fleets? Read any 5-minute
                    briefing in plain language, with zero coding steps and a
                    Teach-Me prompt at the bottom.
                  </p>
                  <button
                    type="button"
                    onClick={() => openTranslator()}
                    className="mt-3 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                  >
                    Want a quick one-line lookup? Open Buzzwords →
                  </button>
                </div>
                <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 shadow-sm md:col-span-5">
                  <Image
                    src={assetUrl("/images/guide-hero.webp")}
                    alt="Warm editorial overview illustration of the AI Concepts Field Guide."
                    width={1376}
                    height={768}
                    className="h-auto w-full rounded-xl"
                  />
                </figure>
              </div>

              <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                  Looking for team rollout, costs, or IT governance?
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  This tab focuses on plain-language AI concepts and how AI tools
                  work. For adoption culture, risk matrices, budgets, and IT
                  templates, switch back to the{" "}
                  <button
                    type="button"
                    onClick={() => openModule(null)}
                    className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                  >
                    Lead &amp; Govern Playbook
                  </button>
                  .
                </p>
              </div>

              <p className="mt-4 text-sm text-[var(--ink-muted)]">
                {hydrated ? conceptReadCount : 0} of {GUIDE_ENTRY_TOTAL}{" "}
                concept briefings marked read · Reviewed {checkedLabel}
              </p>

              {GUIDE_CHAPTERS.map((c) => {
                const cardGrid = (
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {c.entries.map((e) => (
                      <li key={e.id}>
                        <button
                          type="button"
                          onClick={() => openConcept(e.id)}
                          className="editorial-card flex h-full w-full flex-col p-4 text-left transition-colors hover:border-[var(--accent-teal)]"
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                              {e.title}
                            </span>
                            {hydrated && isConceptRead(e.id) && (
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                            )}
                          </span>
                          <span className="mt-0.5 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                            {e.plain}
                          </span>
                          <span className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {e.oneLine}
                          </span>
                          <span className="mt-2 text-xs text-[var(--ink-muted)]">
                            About {e.minutes} minutes
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                );

                if (c.id === OPTIONAL_CHAPTER_ID) {
                  return (
                    <details
                      key={c.id}
                      className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                    >
                      <summary className="cursor-pointer font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                        {c.title} ({c.entries.length} briefings)
                      </summary>
                      <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                        {c.summary}
                      </p>
                      {cardGrid}
                    </details>
                  );
                }

                return (
                  <section key={c.id} className="mt-8">
                    <h2 className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      {c.title}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      {c.summary}
                    </p>
                    {cardGrid}
                  </section>
                );
              })}
            </div>
          )}

          {/* TAB 2: AI Concepts Field Guide (Single Entry) */}
          {routeState.tab === "concepts" && conceptEntry && conceptChapter && (
            <article
              id="fg-panel-concepts"
              role="tabpanel"
              aria-labelledby="fg-tab-concepts"
              className="mt-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openConcept(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-teal-dark)] hover:underline print:hidden"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>All AI Concepts briefings</span>
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)] print:hidden"
                  >
                    <Printer className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                    <span>Print / Save Briefing PDF</span>
                  </button>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-medium text-[var(--ink-muted)]">
                    Briefing {conceptIndex + 1} of {GUIDE_ENTRY_TOTAL}
                  </span>
                </div>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {conceptChapter.title} · About {conceptEntry.minutes} minutes
              </p>
              <h1 className="mt-1 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                {conceptEntry.title}
              </h1>
              <p className="mt-2 inline-block rounded-full bg-[var(--bg-warm-tint)] px-3 py-1 text-sm font-semibold text-[var(--ink-primary)]">
                {conceptEntry.plain}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-[var(--ink-secondary)]">
                {conceptEntry.oneLine}
              </p>

              <ConceptBlock
                icon={<Lightbulb className="h-4 w-4" />}
                title="The idea"
              >
                <div className="space-y-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {conceptEntry.explain.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {conceptEntry.image && (
                  <EditorialFigure
                    src={conceptEntry.image.src}
                    alt={conceptEntry.image.alt}
                    className="mt-5"
                  />
                )}
              </ConceptBlock>

              <ConceptBlock
                icon={<ListTree className="h-4 w-4" />}
                title={conceptEntry.partsTitle}
              >
                <ol className="grid gap-2 sm:grid-cols-2">
                  {conceptEntry.parts.map((part, i) => (
                    <li
                      key={part.name}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3"
                    >
                      <p className="text-sm font-semibold text-[var(--ink-primary)]">
                        <span className="mr-1.5 text-[var(--accent-terracotta)]">
                          {i + 1}
                        </span>
                        {part.name}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {part.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </ConceptBlock>

              <ConceptBlock
                icon={<Telescope className="h-4 w-4" />}
                title={conceptEntry.example.title}
              >
                <div className="space-y-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {conceptEntry.example.text.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </ConceptBlock>

              <ConceptBlock
                icon={<Scale className="h-4 w-4" />}
                title="When it's worth it (and when to skip it)"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--safety-green-ink)]">
                      Use it when
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {conceptEntry.reachFor.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                      Skip it when
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {conceptEntry.leaveIt.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ConceptBlock>

              {conceptEntry.tools && conceptEntry.tools.length > 0 && (
                <ConceptBlock
                  icon={<Wrench className="h-4 w-4" />}
                  title="Tools you may hear about"
                >
                  {conceptEntry.toolsNote && (
                    <p className="mb-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {conceptEntry.toolsNote}
                    </p>
                  )}
                  <ul className="space-y-2.5">
                    {conceptEntry.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed"
                      >
                        <p className="text-[var(--ink-primary)]">
                          <strong className="font-semibold">{tool.name}</strong>{" "}
                          <span className="text-[var(--ink-muted)]">
                            · {tool.maker}
                          </span>
                          {!tool.verified && (
                            <span className="ml-2 rounded-full bg-[var(--bg-amber-tint)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                              Not confirmed
                            </span>
                          )}
                        </p>
                        <p className="text-[var(--ink-secondary)]">
                          {tool.what}
                        </p>
                        <p className="text-[var(--ink-secondary)]">
                          <strong className="font-semibold text-[var(--ink-primary)]">
                            What you need:
                          </strong>{" "}
                          {tool.needs}{" "}
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="whitespace-nowrap font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                          >
                            Official site ↗
                          </a>
                        </p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-[var(--ink-muted)]">
                    Naming a tool here is not a recommendation, and none of
                    these are approved for work use unless your IT team says so.
                    Checked {checkedLabel}. These tools change quickly.
                  </p>
                </ConceptBlock>
              )}

              <ConceptBlock
                icon={<GraduationCap className="h-4 w-4" />}
                title="Have your AI teach you"
                tone="amber"
              >
                <p className="mb-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Paste this into the AI tool you already use. It will ask what
                  you know, teach in small pieces, and check your understanding
                  along the way.
                </p>
                <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-secondary)]">
                      Teach-me prompt
                    </p>
                    <button
                      type="button"
                      onClick={async () => {
                        if (await copyText(buildTeachPrompt(conceptEntry))) {
                          setCopied(true);
                          window.setTimeout(() => setCopied(false), 2000);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)] print:hidden"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span aria-live="polite">
                        {copied ? "Copied" : "Copy"}
                      </span>
                    </button>
                  </div>
                  <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap px-4 py-3 font-sans text-sm leading-relaxed text-[var(--ink-primary)] print:max-h-none print:overflow-visible">
                    {buildTeachPrompt(conceptEntry)}
                  </pre>
                </div>
              </ConceptBlock>

              <ConceptBlock
                icon={<HelpCircle className="h-4 w-4" />}
                title="Questions to ask yourself"
              >
                <ul className="list-disc space-y-1.5 pl-5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {conceptEntry.askYourself.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </ConceptBlock>

              {conceptEntry.related.length > 0 && (
                <div className="mt-6 text-sm">
                  <p className="font-semibold text-[var(--ink-primary)]">
                    Related lessons and pages
                  </p>
                  <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                    {conceptEntry.related.map((link) => {
                      const topicMatch = link.href.match(
                        /^\/field-guide\?topic=([a-z0-9-]+)$/
                      );
                      const moduleMatch = link.href.match(
                        /^\/field-guide\?module=([a-z0-9-]+)$/
                      );
                      return (
                        <li key={link.href}>
                          {moduleMatch ? (
                            <button
                              type="button"
                              onClick={() => openModule(moduleMatch[1])}
                              className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                            >
                              {link.label}
                            </button>
                          ) : topicMatch ? (
                            <button
                              type="button"
                              onClick={() => openConcept(topicMatch[1])}
                              className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                            >
                              {link.label}
                            </button>
                          ) : (
                            <Link
                              href={link.href}
                              className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                            >
                              {link.label}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {nextEntersOptional && nextChapter && (
                <p className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)] print:hidden">
                  <strong className="text-[var(--ink-primary)]">
                    You have finished the core briefings.
                  </strong>{" "}
                  Up next is the optional chapter, {nextChapter.title}. It is
                  for people who build or run AI tools, so feel free to skip it
                  and return to{" "}
                  <button
                    type="button"
                    onClick={() => openConcept(null)}
                    className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                  >
                    all briefings
                  </button>
                  .
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 print:hidden">
                <button
                  type="button"
                  onClick={() =>
                    openConcept(prevConcept ? prevConcept.id : null)
                  }
                  aria-label={
                    prevConcept
                      ? `Back: Briefing ${conceptIndex}, ${prevConcept.title}`
                      : undefined
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span>
                    {prevConcept
                      ? `Back: Briefing ${conceptIndex}`
                      : "All briefings"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    toggleAppStep(guideProgressKey(conceptEntry.id))
                  }
                  aria-pressed={isConceptRead(conceptEntry.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    isConceptRead(conceptEntry.id)
                      ? "border-[var(--safety-green-ink)]/35 bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  }`}
                >
                  <Check className="h-4 w-4" />
                  <span>
                    {isConceptRead(conceptEntry.id)
                      ? "Marked read"
                      : "Mark as read"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openConcept(nextConcept ? nextConcept.id : null)
                  }
                  aria-label={
                    nextConcept
                      ? `${nextEntersOptional ? "Next (optional)" : "Next"}: Briefing ${conceptIndex + 2}, ${nextConcept.title}`
                      : undefined
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                >
                  <span>
                    {nextConcept
                      ? `${nextEntersOptional ? "Next (optional)" : "Next"}: Briefing ${conceptIndex + 2}`
                      : "All briefings"}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </article>
          )}
        </div>
      )}
    </SiteFrame>
  );
}

function ConceptBlock({
  icon,
  title,
  tone = "plain",
  children,
}: {
  icon: ReactNode;
  title: string;
  tone?: "plain" | "amber";
  children: ReactNode;
}) {
  return (
    <section
      className={`mt-6 rounded-2xl border p-5 sm:p-6 ${
        tone === "amber"
          ? "border-[var(--border-strong)] bg-[var(--bg-amber-tint)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      }`}
    >
      <h2 className="flex items-center gap-2 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
        <span className="text-[var(--accent-teal)]">{icon}</span>
        <span>{title}</span>
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
