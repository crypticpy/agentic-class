"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  Clock,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  GraduationCap,
  Library,
  Lightbulb,
  MessagesSquare,
  PlayCircle,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  LEARNING_HUB,
  LEARNING_HUB_PLAYBOOK_TOTAL,
  LEARNING_HUB_PROGRAM_TOTAL,
  costLabelFor,
  isZeroBudget,
  type LearningHubCostTier,
  type LearningHubRoleId,
  type LearningHubTrackId,
} from "@data/learning-hub";
import { COURSE_LESSON_TOTAL } from "@data/course-outline";
import { VIDEO_ENTRY_MIX } from "@data/video-library";
import type { PortalData } from "@/lib/portalData";
import { copyText } from "@/lib/clipboard";
import { assetUrl } from "@/lib/assetUrl";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { LearningPlansSection } from "./LearningPlansSection";
import { ResourceDirectory } from "./library/ResourceDirectory";

type HubTab = "certifications" | "playbooks" | "directory";

interface LearningHubClientProps {
  data: PortalData;
}

const VALID_TRACKS: LearningHubTrackId[] = [
  "foundations",
  "personal-agents",
  "strategy-governance",
  "process-data",
  "it-leadership",
];

const VALID_ROLES: LearningHubRoleId[] = [
  "staff",
  "manager",
  "executive",
  "builder",
];

const TAB_NAMES: Record<HubTab, string> = {
  certifications: "Role Playlists & Certifications",
  playbooks: "Playbooks & Voices",
  directory: "Walkthrough Videos & Guides",
};

function parseHubLocation(params: URLSearchParams): {
  tab: HubTab;
  track: "all" | LearningHubTrackId;
  role: "all" | LearningHubRoleId;
  freeOnly: boolean;
  /** What we fell back to for link values we no longer recognize. */
  fallbacks: string[];
} {
  const fallbacks: string[] = [];
  const rawTab = params.get("tab");
  const tab: HubTab =
    rawTab === "playbooks" || rawTab === "voices"
      ? "playbooks"
      : rawTab === "directory"
        ? "directory"
        : "certifications";
  if (rawTab && rawTab !== "voices" && rawTab !== tab) {
    fallbacks.push(TAB_NAMES[tab]);
  }

  const rawTrack = params.get("track");
  const track = VALID_TRACKS.find((t) => t === rawTrack) ?? "all";
  if (rawTrack && rawTrack !== "all" && track === "all") {
    fallbacks.push("all tracks");
  }

  const rawRole = params.get("role");
  const role = VALID_ROLES.find((r) => r === rawRole) ?? "all";
  if (rawRole && rawRole !== "all" && role === "all") {
    fallbacks.push("all roles");
  }

  const freeOnly = params.get("free") === "1";

  return {
    tab,
    track: tab === "certifications" ? track : "all",
    role,
    freeOnly,
    fallbacks,
  };
}

const COST_BADGE_CLASS: Record<LearningHubCostTier, string> = {
  free: "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]",
  freemium: "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]",
  "preview-paywall":
    "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]",
  paid: "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)]",
};

function costBadge(item: { costTier: LearningHubCostTier; costLabel?: string }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${COST_BADGE_CLASS[item.costTier]}`}
    >
      {costLabelFor(item)}
    </span>
  );
}

export function LearningHubClient({ data }: LearningHubClientProps) {
  const { state, hydrated } = useLearningProgress();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  const [activeTab, setActiveTab] = useState<HubTab>("certifications");
  const [selectedTrack, setSelectedTrack] = useState<
    "all" | LearningHubTrackId
  >("all");
  const [selectedRole, setSelectedRole] = useState<"all" | LearningHubRoleId>(
    "all"
  );
  const [freeOnly, setFreeOnly] = useState(false);
  const [directoryQuery, setDirectoryQuery] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle"
  );
  // Deep-link arrival: collapse the hero so the visitor lands on the content.
  const [heroCollapsed, setHeroCollapsed] = useState(false);
  const [linkFallbackNote, setLinkFallbackNote] = useState("");
  const arrivalHandled = useRef(false);

  useEffect(() => {
    const parsed = parseHubLocation(new URLSearchParams(searchKey));
    setActiveTab(parsed.tab);
    setSelectedTrack(parsed.track);
    setSelectedRole(parsed.role);
    setFreeOnly(parsed.freeOnly);
    if (!searchKey) {
      setDirectoryQuery("");
    }

    // Everything below runs once, for the URL the visitor arrived with.
    // Later URL changes come from our own filter clicks or Back/Forward.
    if (arrivalHandled.current) return;
    arrivalHandled.current = true;
    if (parsed.fallbacks.length > 0) {
      setLinkFallbackNote(
        `That link has moved. Showing ${parsed.fallbacks.join(" and ")} instead.`
      );
    }
    if (searchKey) {
      setHeroCollapsed(true);
      if (parsed.track !== "all") {
        const targetId = `track-${parsed.track}`;
        window.requestAnimationFrame(() => {
          document
            .getElementById(targetId)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }, [searchKey]);

  useEffect(() => {
    function onPopState() {
      const parsed = parseHubLocation(
        new URLSearchParams(window.location.search)
      );
      setActiveTab(parsed.tab);
      setSelectedTrack(parsed.track);
      setSelectedRole(parsed.role);
      setFreeOnly(parsed.freeOnly);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function syncUrl(next: {
    tab?: HubTab;
    track?: "all" | LearningHubTrackId;
    role?: "all" | LearningHubRoleId;
    freeOnly?: boolean;
  }) {
    const tab = next.tab ?? activeTab;
    const track = next.track ?? selectedTrack;
    const role = next.role ?? selectedRole;
    const free = next.freeOnly ?? freeOnly;

    setActiveTab(tab);
    setSelectedTrack(track);
    setSelectedRole(role);
    setFreeOnly(free);

    const url = new URL(window.location.href);
    if (tab === "certifications") url.searchParams.delete("tab");
    else url.searchParams.set("tab", tab);

    if (tab !== "certifications" || track === "all")
      url.searchParams.delete("track");
    else url.searchParams.set("track", track);

    if (role === "all") url.searchParams.delete("role");
    else url.searchParams.set("role", role);

    if (!free) url.searchParams.delete("free");
    else url.searchParams.set("free", "1");

    // Each filter click is one Back step. Skip clicks that change nothing.
    if (url.toString() !== window.location.href) {
      window.history.pushState(null, "", url.toString());
    }
  }

  function resetFilters() {
    syncUrl({ track: "all", role: "all", freeOnly: false });
  }

  const checkedLabel = new Date(
    `${LEARNING_HUB.checkedOn}T12:00:00`
  ).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const matchesFilters = (
    roles: LearningHubRoleId[],
    tier: LearningHubCostTier
  ) => {
    if (freeOnly && !isZeroBudget(tier)) return false;
    if (selectedRole !== "all" && !roles.includes(selectedRole)) return false;
    return true;
  };

  const visibleTracks = useMemo(() => {
    const base =
      selectedTrack === "all"
        ? LEARNING_HUB.tracks
        : LEARNING_HUB.tracks.filter((t) => t.id === selectedTrack);
    return base
      .map((t) => ({
        ...t,
        items: t.items.filter((item) =>
          matchesFilters(item.roles, item.costTier)
        ),
      }))
      .filter((t) => t.items.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTrack, selectedRole, freeOnly]);

  const visiblePlaybookPillars = useMemo(
    () =>
      LEARNING_HUB.playbookPillars
        .map((pillar) => ({
          ...pillar,
          items: pillar.items.filter((item) =>
            matchesFilters(item.roles, item.costTier)
          ),
        }))
        .filter((pillar) => pillar.items.length > 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedRole, freeOnly]
  );

  const visibleBooks = useMemo(
    () =>
      LEARNING_HUB.books.filter((b) => matchesFilters(b.roles, b.costTier)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedRole, freeOnly]
  );

  const visibleVoices = useMemo(
    () =>
      LEARNING_HUB.voicesAndCommunities.filter((v) =>
        matchesFilters(v.roles, v.costTier)
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedRole, freeOnly]
  );

  const visibleCodeResources = useMemo(
    () =>
      LEARNING_HUB.codeLevelResources.filter(
        (c) => !freeOnly || isZeroBudget(c.costTier)
      ),
    [freeOnly]
  );

  const playbooksTabEmpty =
    visiblePlaybookPillars.length === 0 &&
    visibleBooks.length === 0 &&
    visibleVoices.length === 0 &&
    visibleCodeResources.length === 0;

  const selectedRoleLabel =
    LEARNING_HUB.roles.find((r) => r.id === selectedRole)?.label ?? "";
  const selectedTrackLabel =
    LEARNING_HUB.tracks.find((t) => t.id === selectedTrack)?.label ?? "";
  const activeFilterSummary = [
    selectedTrackLabel && `the ${selectedTrackLabel} track`,
    selectedRoleLabel && `the ${selectedRoleLabel} role`,
    freeOnly && "free items only",
  ]
    .filter(Boolean)
    .join(", ");

  // Count resources by what they are, so "64" and "44" never get mixed up.
  const walkthroughVideoCount = data.resources.filter(
    (r) => r.mediaType === "video" && r.resourceKind !== "channel"
  ).length;
  const writtenGuideCount = data.resources.filter(
    (r) => r.mediaType === "article"
  ).length;
  const channelPageCount = data.resources.filter(
    (r) => r.resourceKind === "channel"
  ).length;

  const mainDirectoryTracks = data.tracks;

  const filteredDirectoryResources = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    if (!q) return data.resources;
    return data.resources.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.creator.toLowerCase().includes(q) ||
        r.why.toLowerCase().includes(q) ||
        r.track.toLowerCase().includes(q)
    );
  }, [data.resources, directoryQuery]);

  async function handleCopyCoachPrompt() {
    const ok = await copyText(LEARNING_HUB.studyPlanCoachPrompt);
    setCopyStatus(ok ? "copied" : "failed");
    window.setTimeout(() => setCopyStatus("idle"), 2200);
  }

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Library", href: "/resources" },
        { label: "Courses & Career Plans" },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={COURSE_LESSON_TOTAL}
      hideProgressBar
    >
      {() => (
        <div>
          {/* Sibling Switcher: Courses & Career Plans <-> Video Directory */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] print:hidden">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
              <nav
                aria-label="Library sections"
                className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 text-xs font-semibold"
              >
                <Link
                  href="/resources"
                  aria-current="page"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-white"
                >
                  <Library className="h-3.5 w-3.5" />
                  <span>Courses &amp; Career Plans</span>
                </Link>
                <Link
                  href="/videos"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  <span>Video Directory</span>
                </Link>
              </nav>
              <span className="text-xs text-[var(--ink-muted)]">
                Courses and career plans here. {VIDEO_ENTRY_MIX} in the Video
                Directory.
              </span>
            </div>
          </div>

          {/* Primary 3-Tab Switcher (above the hero so it is the first thing you can use) */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] print:hidden">
            <div
              role="tablist"
              aria-label="Courses & Career Plans sections"
              onKeyDown={onTabListKeyDown}
              className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-3 sm:px-6"
            >
              <button
                id="hub-tab-certifications"
                type="button"
                role="tab"
                aria-selected={activeTab === "certifications"}
                aria-controls="hub-panel-certifications"
                tabIndex={activeTab === "certifications" ? 0 : -1}
                onClick={() => syncUrl({ tab: "certifications", track: "all" })}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  activeTab === "certifications"
                    ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white"
                    : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Award className="h-4 w-4" />
                <span>
                  {TAB_NAMES.certifications} ({LEARNING_HUB_PROGRAM_TOTAL}{" "}
                  programs)
                </span>
              </button>
              <button
                id="hub-tab-playbooks"
                type="button"
                role="tab"
                aria-selected={activeTab === "playbooks"}
                aria-controls="hub-panel-playbooks"
                tabIndex={activeTab === "playbooks" ? 0 : -1}
                onClick={() => syncUrl({ tab: "playbooks" })}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  activeTab === "playbooks"
                    ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white"
                    : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Building2 className="h-4 w-4" />
                <span>
                  {TAB_NAMES.playbooks} ({LEARNING_HUB_PLAYBOOK_TOTAL} items)
                </span>
              </button>
              <button
                id="hub-tab-directory"
                type="button"
                role="tab"
                aria-selected={activeTab === "directory"}
                aria-controls="hub-panel-directory"
                tabIndex={activeTab === "directory" ? 0 : -1}
                onClick={() => syncUrl({ tab: "directory" })}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  activeTab === "directory"
                    ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white"
                    : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Compass className="h-4 w-4" />
                <span>
                  {TAB_NAMES.directory} ({data.resources.length} resources)
                </span>
              </button>
            </div>
          </div>

          {linkFallbackNote && (
            <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
              <p
                role="status"
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-amber-tint)]/60 px-4 py-2.5 text-xs text-[var(--ink-primary)]"
              >
                <span>{linkFallbackNote}</span>
                <button
                  type="button"
                  onClick={() => setLinkFallbackNote("")}
                  className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                >
                  Dismiss
                </button>
              </p>
            </div>
          )}

          {/* Editorial Hero (collapsed to a title bar when you arrive from a deep link) */}
          {heroCollapsed ? (
            <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-4">
              <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-2 px-4 sm:px-6">
                <h1 className="font-editorial text-2xl font-semibold leading-tight text-[var(--ink-primary)]">
                  Courses &amp; Career Plans
                </h1>
                <button
                  type="button"
                  onClick={() => setHeroCollapsed(false)}
                  className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80 print:hidden"
                >
                  Show page introduction
                </button>
              </div>
            </section>
          ) : (
            <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8 sm:py-10">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-sage-tint)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                      <Library className="h-3.5 w-3.5" />
                      <span>
                        Role Playlists · Certifications · Public-Sector Playbooks
                      </span>
                    </p>
                    <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
                      Courses &amp; Career Plans
                    </h1>
                    <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                      Vetted courses, certifications, books, and public-sector
                      playbooks, with no sponsored bootcamps. Pick your role
                      below for a 6-step starting list, or search{" "}
                      {walkthroughVideoCount} walkthrough videos and{" "}
                      {writtenGuideCount} written guides.
                    </p>
                    <p className="mt-2.5 text-xs text-[var(--ink-muted)]">
                      {LEARNING_HUB_PROGRAM_TOTAL} structured programs ·{" "}
                      {LEARNING_HUB_PLAYBOOK_TOTAL} playbooks, books &amp;
                      voices · {walkthroughVideoCount} walkthrough videos ·{" "}
                      {writtenGuideCount} written guides · Checked{" "}
                      {checkedLabel}
                    </p>
                  </div>

                  <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1.5 shadow-sm md:col-span-5">
                    <Image
                      src={assetUrl("/images/learning-hub-hero.webp")}
                      alt="Warm editorial illustration of a calm study desk with stacked handbooks, a framed certificate, a compass, and a mug."
                      width={1376}
                      height={768}
                      priority
                      className="h-auto w-full rounded-xl"
                    />
                  </figure>
                </div>
              </div>
            </section>
          )}

          {/* Your Role & Zero-Budget Filter Bar (Tabs 1 & 2). The only role control on the page. */}
          {activeTab !== "directory" && (
            <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 print:hidden">
              <div
                id="learning-role-filter"
                tabIndex={-1}
                className="flex scroll-mt-24 flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 focus:outline-2 focus:outline-[var(--accent-teal)]"
              >
                <div
                  role="group"
                  aria-label="Your role"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  <span className="mr-1 text-xs font-semibold text-[var(--ink-muted)]">
                    Your role:
                  </span>
                  <button
                    type="button"
                    aria-pressed={selectedRole === "all"}
                    onClick={() => syncUrl({ role: "all" })}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      selectedRole === "all"
                        ? "bg-[var(--ink-primary)] text-white"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)]"
                    }`}
                  >
                    All Roles
                  </button>
                  {LEARNING_HUB.roles.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      aria-pressed={selectedRole === r.id}
                      onClick={() => syncUrl({ role: r.id })}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        selectedRole === r.id
                          ? "bg-[var(--accent-terracotta)] text-white"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)]"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  aria-pressed={freeOnly}
                  onClick={() => syncUrl({ freeOnly: !freeOnly })}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    freeOnly
                      ? "border-[var(--safety-green-ink)] bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)]"
                  }`}
                >
                  {freeOnly && <Check className="h-3.5 w-3.5" />}
                  <span>Free / Zero-Budget Path Only</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 1: ROLE PLAYLISTS & CERTIFICATIONS */}
          {activeTab === "certifications" && (
            <div
              id="hub-panel-certifications"
              role="tabpanel"
              aria-labelledby="hub-tab-certifications"
              className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10"
            >
              {/* Unified Guided Role Path Finder (Quick Start 6-Step Playlists + Full 4-Stage Career Plans) */}
              <LearningPlansSection
                selectedRole={selectedRole}
                onSelectRole={(role) => syncUrl({ role })}
                roles={LEARNING_HUB.roles}
                playlists={LEARNING_HUB.rolePlaylists}
                plans={LEARNING_HUB.learningPlans ?? []}
                freeOnly={freeOnly}
              />

              {/* Honest Portfolio vs. Certification Note */}
              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/65 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-terracotta)]" />
                  <div>
                    <h2 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                      {LEARNING_HUB.portfolioVsCert.heading}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {LEARNING_HUB.portfolioVsCert.body}
                    </p>
                    {LEARNING_HUB.vettingNote && (
                      <details className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
                        <summary className="cursor-pointer text-xs font-semibold text-[var(--accent-teal-dark)]">
                          {LEARNING_HUB.vettingNote.heading}
                        </summary>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {LEARNING_HUB.vettingNote.body}
                        </p>
                        <p className="mt-2 border-t border-[var(--border-subtle)] pt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          <strong className="font-semibold text-[var(--ink-primary)]">
                            Paywall heads-up:
                          </strong>{" "}
                          Many Coursera courses now open only Module 1 for
                          free (preview mode) instead of a free full-course
                          audit. Our{" "}
                          <Link
                            href="/videos"
                            className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                          >
                            Video Directory
                          </Link>{" "}
                          lists free university lecture channels such as
                          Stanford Online, CMU, MIT, and UC Berkeley RDI
                          alongside official academies. A few entries mix free
                          and paid, like Noah Gift&apos;s Pragmatic AI Labs (free
                          YouTube lectures, paid Duke track on Coursera), and
                          each card says which part costs money.
                        </p>
                      </details>
                    )}
                  </div>
                </div>
              </div>

              {/* Track Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  Filter by track:
                </span>
                <button
                  type="button"
                  aria-pressed={selectedTrack === "all"}
                  onClick={() => syncUrl({ track: "all" })}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedTrack === "all"
                      ? "bg-[var(--ink-primary)] text-white"
                      : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)]"
                  }`}
                >
                  All {LEARNING_HUB.tracks.length} Tracks
                </button>
                {LEARNING_HUB.tracks.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    aria-pressed={selectedTrack === track.id}
                    onClick={() => syncUrl({ track: track.id })}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selectedTrack === track.id
                        ? "bg-[var(--accent-terracotta)] text-white"
                        : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)]"
                    }`}
                  >
                    {track.label}
                  </button>
                ))}
              </div>

              {/* Structured Certification & Course Tracks */}
              <div className="space-y-10">
                {visibleTracks.length === 0 && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-center"
                  >
                    <p className="text-sm text-[var(--ink-secondary)]">
                      No courses match these filters yet:{" "}
                      {activeFilterSummary}.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                    >
                      Clear filters and show all courses
                    </button>
                  </div>
                )}
                {visibleTracks.map((track) => (
                  <section key={track.id} id={`track-${track.id}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                          {track.audience}
                        </p>
                        <h2 className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                          {track.label}
                        </h2>
                      </div>
                      <span className="text-xs font-medium text-[var(--ink-muted)]">
                        {track.items.length} vetted programs
                      </span>
                    </div>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {track.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/55 px-4 py-2.5 text-xs">
                      <span className="text-[var(--ink-secondary)]">
                        <strong className="font-semibold text-[var(--accent-teal-dark)]">
                          Apply it here:
                        </strong>{" "}
                        {track.practiceNote}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {track.practiceLinks.map((pl) => (
                          <Link
                            key={pl.href}
                            href={pl.href}
                            className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                          >
                            <span>{pl.label}</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {track.items.map((item) => {
                        const primaryHref = item.startUrl ?? item.url;
                        const primaryLabel = item.startLabel ?? "Open Resource";
                        const hasDistinctHub =
                          Boolean(item.startUrl) && item.startUrl !== item.url;

                        return (
                          <article
                            key={item.title}
                            className="editorial-card flex flex-col justify-between p-5"
                          >
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="rounded-full bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
                                    {item.kind}
                                  </span>
                                  {item.deliveryBadge && (
                                    <span
                                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                        item.deliveryBadge === "Direct University"
                                          ? "bg-[var(--bg-amber-tint)] text-[var(--ink-primary)]"
                                          : item.deliveryBadge === "Open Ecosystem"
                                            ? "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]"
                                            : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)]"
                                      }`}
                                    >
                                      {item.deliveryBadge}
                                    </span>
                                  )}
                                </div>
                                {costBadge(item)}
                              </div>

                              <h3 className="mt-2.5 font-editorial text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                                {item.title}
                              </h3>
                              <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
                                {item.provider} · {item.level} · {item.cost}
                              </p>

                              {(item.effort || item.prereq) && (
                                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--ink-muted)]">
                                  {item.effort && (
                                    <span className="inline-flex items-center gap-1">
                                      <Clock className="h-3 w-3 text-[var(--accent-teal)]" />
                                      <span>{item.effort}</span>
                                    </span>
                                  )}
                                  {item.prereq && (
                                    <span>
                                      <strong className="font-medium text-[var(--ink-secondary)]">
                                        Prereq:
                                      </strong>{" "}
                                      {item.prereq}
                                    </span>
                                  )}
                                </div>
                              )}

                              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                                {item.bestFor}
                              </p>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-3 pt-2">
                              {item.internalHref ? (
                                <Link
                                  href={item.internalHref}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                                >
                                  <GraduationCap className="h-3.5 w-3.5" />
                                  <span>{primaryLabel}</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                              ) : (
                                <>
                                  <a
                                    href={primaryHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                                  >
                                    <span>{primaryLabel}</span>
                                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span className="sr-only"> (opens in a new tab)</span>
                                  </a>
                                  {hasDistinctHub && (
                                    <a
                                      href={item.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                                    >
                                      <span>{item.hubLabel ?? "More from this provider"}</span>
                                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                      <span className="sr-only"> (opens in a new tab)</span>
                                    </a>
                                  )}
                                </>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>

              <p className="text-xs text-[var(--ink-muted)]">
                External listings are independent educational references, not
                organizational endorsements. Confirm exam codes, fees, and
                prerequisites on the provider&apos;s official page (checked{" "}
                {checkedLabel}).
              </p>

              {/* 90-Day Study Plan Coach Prompt */}
              <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-amber-tint)]/55 p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--safety-yellow-ink)]">
                      <MessagesSquare className="h-3.5 w-3.5" />
                      <span>Self-Contained Study Advisor Prompt</span>
                    </p>
                    <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                      Build a 90-day learning plan for your role
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Copy and paste this into Copilot, ChatGPT, Claude, or
                      Gemini. It includes the tracks and playbooks from this page
                      and asks five quick questions before designing a realistic
                      schedule.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 print:hidden">
                    <button
                      type="button"
                      onClick={() => void handleCopyCoachPrompt()}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[var(--accent-terracotta-dark)]"
                    >
                      {copyStatus === "copied" ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied Study Prompt</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy 90-Day Coach Prompt</span>
                        </>
                      )}
                    </button>
                    <span
                      role="status"
                      aria-live="polite"
                      className="sr-only"
                    >
                      {copyStatus === "copied"
                        ? "Copied 90-day study prompt to clipboard"
                        : copyStatus === "failed"
                          ? "Clipboard copy failed"
                          : ""}
                    </span>
                  </div>
                </div>

                <pre
                  tabIndex={0}
                  className="mt-4 max-h-56 overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[var(--ink-secondary)] focus:outline-2 focus:outline-[var(--accent-teal)] print:max-h-none print:overflow-visible"
                >
                  {LEARNING_HUB.studyPlanCoachPrompt}
                </pre>
              </section>

              {/* Lessons From Real Workplace Rollouts */}
              <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                  Lessons From Real Workplace Rollouts
                </h2>
                <div className="mt-3 grid gap-4 md:grid-cols-3">
                  {LEARNING_HUB.fieldNotes.map((fn) => (
                    <div
                      key={fn.title}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                    >
                      <h3 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                        {fn.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {fn.note}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: PLAYBOOKS, PUBLIC SECTOR & VOICES */}
          {activeTab === "playbooks" && (
            <div
              id="hub-panel-playbooks"
              role="tabpanel"
              aria-labelledby="hub-tab-playbooks"
              className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10"
            >
              {playbooksTabEmpty && (
                <div
                  role="status"
                  className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-center"
                >
                  <p className="text-sm text-[var(--ink-secondary)]">
                    No playbooks, books, or voices match these filters yet:{" "}
                    {activeFilterSummary}.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    Clear filters and show everything
                  </button>
                </div>
              )}

              {/* Playbook Pillars (Municipal/Public Sector, Governance/Security, Team Leadership) */}
              {visiblePlaybookPillars.map((pillar) => (
                <section key={pillar.id} id={`pillar-${pillar.id}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                    <div>
                      <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        {pillar.title}
                      </h2>
                      <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                        {pillar.summary}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      {pillar.items.length} resources
                    </span>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {pillar.items.map((item) => {
                      const hasDistinctHub = item.startUrl !== item.url;
                      return (
                        <article
                          key={item.name}
                          className="editorial-card flex flex-col justify-between p-5"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="rounded-full bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
                                {item.kind}
                              </span>
                              {costBadge(item)}
                            </div>
                            <h3 className="mt-2.5 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
                              {item.affiliation}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {item.summary}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-3 pt-2">
                            <a
                              href={item.startUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                            >
                              <span>{item.startLabel}</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                            {hasDistinctHub && (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                              >
                                <span>{item.hubLabel ?? "More from this provider"}</span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                <span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}

              {/* Practical Books */}
              {visibleBooks.length > 0 && (
                <section>
                  <div className="border-b border-[var(--border-subtle)] pb-3">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Books to Keep</span>
                    </p>
                    <h2 className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                      Books worth your time
                    </h2>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-3">
                    {visibleBooks.map((book) => (
                      <article
                        key={book.title}
                        className="editorial-card flex flex-col justify-between p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[var(--accent-teal-dark)]">
                              {book.author}
                            </span>
                            {costBadge(book)}
                          </div>
                          <h3 className="mt-1.5 font-editorial text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                            {book.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {book.bestFor}
                          </p>
                        </div>
                        <a
                          href={book.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                        >
                          <span>Publisher page</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* Shows & Practitioner Voices */}
              {visibleVoices.length > 0 && (
                <section>
                  <div className="border-b border-[var(--border-subtle)] pb-3">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                      <Users className="h-3.5 w-3.5" />
                      <span>Worth Following</span>
                    </p>
                    <h2 className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                      Shows, blogs, and deep dives
                    </h2>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {visibleVoices.map((v) => {
                      const primaryHref = v.startUrl ?? v.url;
                      const primaryLabel = v.startLabel ?? "Visit resource";
                      const hasDistinctHub =
                        Boolean(v.startUrl) && v.startUrl !== v.url;
                      return (
                        <article
                          key={v.name}
                          className="editorial-card flex flex-col justify-between p-5"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
                                {v.kind}
                              </span>
                              {costBadge(v)}
                            </div>
                            <h3 className="mt-2 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                              {v.name}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {v.whyFollow}
                            </p>
                          </div>
                          <div className="mt-4 flex flex-wrap items-center gap-3">
                            <a
                              href={primaryHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                            >
                              <span>{primaryLabel}</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                            {hasDistinctHub && (
                              <a
                                href={v.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                              >
                                <span>{v.hubLabel ?? "More from this provider"}</span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                <span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Progressive Disclosure: IT Architects & Developers (Code-Level) */}
              {visibleCodeResources.length > 0 && (
                <details
                  open={selectedRole === "builder"}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
                >
                  <summary className="cursor-pointer font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                    <span className="inline-flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-[var(--accent-teal)]" />
                      <span>
                        For IT Architects &amp; Developers: Code-Level Harnesses,
                        MCP &amp; Evals ({visibleCodeResources.length})
                      </span>
                    </span>
                  </summary>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                    Optional technical references for engineering leads building
                    custom connectors, evaluation pipelines, and deterministic
                    agent harnesses.
                  </p>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {visibleCodeResources.map((c) => {
                      const hasDistinctHub = c.startUrl !== c.url;
                      return (
                        <article
                          key={c.name}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[var(--ink-muted)]">
                              {c.affiliation}
                            </span>
                            {costBadge(c)}
                          </div>
                          <h3 className="mt-1 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                            {c.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {c.summary}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <a
                              href={c.startUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                            >
                              <span>{c.startLabel}</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                            {hasDistinctHub && (
                              <a
                                href={c.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                              >
                                <span>{c.hubLabel ?? "More from this provider"}</span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                <span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </details>
              )}
            </div>
          )}

          {/* TAB 3: WALKTHROUGH VIDEOS & GUIDES DIRECTORY */}
          {activeTab === "directory" && (
            <div
              id="hub-panel-directory"
              role="tabpanel"
              aria-labelledby="hub-tab-directory"
              className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/75 px-5 py-4 text-xs sm:text-sm">
                <span className="inline-flex items-start gap-2.5 text-[var(--ink-primary)] sm:items-center">
                  <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-terracotta)] sm:mt-0" />
                  <span>
                    Looking for whole channels instead of single videos? The
                    Video Directory lists {VIDEO_ENTRY_MIX}, with 30-day watch
                    packs and ratings.
                  </span>
                </span>
                <Link
                  href="/videos"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                >
                  <span>Open Video Directory →</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/65 px-5 py-3.5 text-xs sm:text-sm">
                <span className="text-[var(--ink-primary)]">
                  <strong className="font-semibold text-[var(--accent-teal-dark)]">
                    Need city or county AI policies, procurement templates, or
                    CIO benchmarks?
                  </strong>{" "}
                  Jump to our Public-Sector Playbooks.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    syncUrl({ tab: "playbooks" });
                    window.requestAnimationFrame(() => {
                      document
                        .getElementById("pillar-public-sector")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    });
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Open Public-Sector Playbooks</span>
                </button>
              </div>

              {/* Search Bar */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 print:hidden">
                <label
                  htmlFor="hub-resource-search"
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-secondary)]"
                >
                  Search all {data.resources.length} resources:{" "}
                  {walkthroughVideoCount} walkthrough videos,{" "}
                  {writtenGuideCount} written guides, and {channelPageCount}{" "}
                  channel pages
                </label>
                <div className="relative mt-2">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                  <input
                    id="hub-resource-search"
                    type="search"
                    value={directoryQuery}
                    onChange={(e) => setDirectoryQuery(e.target.value)}
                    placeholder="Search by topic (Excel, Copilot, NotebookLM, Canva, Git, prompt...)"
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] py-2.5 pr-10 pl-10 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
                  />
                  {directoryQuery && (
                    <button
                      type="button"
                      onClick={() => setDirectoryQuery("")}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                {directoryQuery.trim() && (
                  <p className="mt-2 text-xs text-[var(--ink-muted)]">
                    Showing {filteredDirectoryResources.length} of{" "}
                    {data.resources.length} resources matching &ldquo;
                    {directoryQuery.trim()}&rdquo;.
                  </p>
                )}
              </div>

              {directoryQuery.trim() ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {filteredDirectoryResources.map((r) => (
                    <article
                      key={r.id}
                      className="editorial-card flex flex-col justify-between p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                          <span className="font-semibold text-[var(--accent-teal-dark)]">
                            {r.creator}
                          </span>
                          <span>{r.duration ?? r.format}</span>
                        </div>
                        <h3 className="mt-1 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                          {r.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {r.why}
                        </p>
                      </div>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                      >
                        <span>Open resource</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </article>
                  ))}
                  {filteredDirectoryResources.length === 0 && (
                    <p className="col-span-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center text-sm text-[var(--ink-muted)]">
                      No walkthroughs matched &ldquo;{directoryQuery.trim()}
                      &rdquo;. Try another keyword or clear the search box.
                    </p>
                  )}
                </div>
              ) : (
                <ResourceDirectory
                  tracks={mainDirectoryTracks}
                  resources={data.resources}
                />
              )}
            </div>
          )}
        </div>
      )}
    </SiteFrame>
  );
}
