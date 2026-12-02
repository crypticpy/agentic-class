"use client";

import { useEffect, useMemo, useState } from "react";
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
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  LEARNING_HUB,
  LEARNING_HUB_PLAYBOOK_TOTAL,
  LEARNING_HUB_PROGRAM_TOTAL,
  type LearningHubCostTier,
  type LearningHubRoleId,
  type LearningHubTrackId,
} from "@data/learning-hub";
import { COURSE_LESSON_TOTAL } from "@data/course-outline";
import type { PortalData } from "@/lib/portalData";
import { copyText } from "@/lib/clipboard";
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

function parseHubLocation(params: URLSearchParams): {
  tab: HubTab;
  track: "all" | LearningHubTrackId;
  role: "all" | LearningHubRoleId;
  freeOnly: boolean;
} {
  const rawTab = params.get("tab");
  const tab: HubTab =
    rawTab === "playbooks" || rawTab === "voices"
      ? "playbooks"
      : rawTab === "directory"
        ? "directory"
        : "certifications";

  const rawTrack = params.get("track") as LearningHubTrackId | null;
  const track =
    rawTrack && VALID_TRACKS.includes(rawTrack) ? rawTrack : "all";

  const rawRole = params.get("role") as LearningHubRoleId | null;
  const role = rawRole && VALID_ROLES.includes(rawRole) ? rawRole : "all";

  const freeOnly = params.get("free") === "1";

  return {
    tab,
    track: tab === "certifications" ? track : "all",
    role,
    freeOnly,
  };
}

function costBadge(tier: LearningHubCostTier) {
  if (tier === "free") {
    return (
      <span className="rounded-full bg-[var(--safety-green-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--safety-green-ink)]">
        Free
      </span>
    );
  }
  if (tier === "freemium") {
    return (
      <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
        Free Preview / Audit
      </span>
    );
  }
  return (
    <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
      Paid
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

  useEffect(() => {
    const parsed = parseHubLocation(new URLSearchParams(searchKey));
    setActiveTab(parsed.tab);
    setSelectedTrack(parsed.track);
    setSelectedRole(parsed.role);
    setFreeOnly(parsed.freeOnly);
    if (!searchKey) {
      setDirectoryQuery("");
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

    window.history.pushState(null, "", url.toString());
  }

  const checkedLabel = new Date(
    `${LEARNING_HUB.checkedOn}T12:00:00`
  ).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const matchesFilters = (
    roles: LearningHubRoleId[],
    tier: LearningHubCostTier
  ) => {
    if (freeOnly && tier === "paid") return false;
    if (selectedRole !== "all" && !roles.includes(selectedRole)) return false;
    return true;
  };

  const activePlaylist = useMemo(
    () =>
      selectedRole === "all"
        ? null
        : LEARNING_HUB.rolePlaylists.find((p) => p.roleId === selectedRole) ??
          null,
    [selectedRole]
  );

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
        (c) => !freeOnly || c.costTier !== "paid"
      ),
    [freeOnly]
  );

  const mainDirectoryTracks = useMemo(
    () => data.tracks.filter((t) => t.id !== "public-sector"),
    [data.tracks]
  );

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
        { label: "Learning Hub" },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={COURSE_LESSON_TOTAL}
    >
      {() => (
        <div>
          {/* Editorial Hero */}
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
                    Learning Hub
                  </h1>
                  <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                    Filter by your workplace role to open a 6-step starter
                    playlist, compare current AI certifications, explore
                    municipal and team-leadership playbooks, or search all{" "}
                    {data.resources.length} verified walkthrough videos and
                    guides.
                  </p>
                  <p className="mt-2.5 text-xs text-[var(--ink-muted)]">
                    {LEARNING_HUB_PROGRAM_TOTAL} structured programs ·{" "}
                    {LEARNING_HUB_PLAYBOOK_TOTAL} playbooks, books &amp; voices ·{" "}
                    {data.resources.length} walkthroughs · Checked {checkedLabel}
                  </p>
                </div>

                <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1.5 shadow-sm md:col-span-5">
                  <Image
                    src="/images/learning-hub-hero.webp"
                    alt="Warm editorial illustration of a calm study desk with stacked handbooks, a framed certificate, a compass, and a mug."
                    width={1376}
                    height={768}
                    priority
                    className="h-auto w-full rounded-xl"
                  />
                </figure>
              </div>

              {/* Primary 3-Tab Switcher */}
              <div
                role="tablist"
                aria-label="Learning Hub sections"
                onKeyDown={onTabListKeyDown}
                className="mt-6 flex flex-wrap gap-2 print:hidden"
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
                    Role Playlists &amp; Certifications (
                    {LEARNING_HUB_PROGRAM_TOTAL})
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
                    Playbooks, Public Sector &amp; Voices (
                    {LEARNING_HUB_PLAYBOOK_TOTAL})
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
                  <span>Course Videos &amp; Walkthroughs ({data.resources.length})</span>
                </button>
              </div>

              {/* Persistent Role & Zero-Budget Filter Bar (Tabs 1 & 2) */}
              {activeTab !== "directory" && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 print:hidden">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-xs font-semibold text-[var(--ink-muted)]">
                      Filter by role:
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
              )}
            </div>
          </section>

          {/* TAB 1: ROLE PLAYLISTS & CERTIFICATIONS */}
          {activeTab === "certifications" && (
            <div
              id="hub-panel-certifications"
              role="tabpanel"
              aria-labelledby="hub-tab-certifications"
              className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10"
            >
              {/* Role-Based 6-Step Starter Playlists (Expanded Front & Center) */}
              <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6">
                {!activePlaylist ? (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                          Role-Based Onboarding
                        </p>
                        <h2 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                          Pick your role for a 6-step starter playlist
                        </h2>
                      </div>
                      <span className="text-xs text-[var(--ink-muted)]">
                        Blends our hands-on guides with vetted external courses
                      </span>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {LEARNING_HUB.roles.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => syncUrl({ role: r.id })}
                          className="editorial-card editorial-card-interactive flex flex-col justify-between p-4 text-left"
                        >
                          <div>
                            <p className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                              {r.label}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                              {r.shortDesc}
                            </p>
                          </div>
                          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                            <span>Open 6-step playlist</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                          6-Step Sequenced Onboarding
                        </p>
                        <h2 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                          {activePlaylist.title}
                        </h2>
                        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                          {activePlaylist.subtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => syncUrl({ role: "all" })}
                        className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      >
                        Show all 4 roles
                      </button>
                    </div>

                    <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                      {activePlaylist.steps
                        .filter((s) => !freeOnly || s.costTier !== "paid")
                        .map((step) => (
                          <li
                            key={step.step}
                            className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs font-bold text-[var(--accent-teal)]">
                                  STEP 0{step.step}
                                </span>
                                {costBadge(step.costTier)}
                              </div>
                              <p className="mt-1.5 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                                {step.title}
                              </p>
                              <p className="text-xs font-medium text-[var(--ink-muted)]">
                                {step.provider}
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                                {step.why}
                              </p>
                            </div>
                            <div className="mt-3">
                              {step.internal ? (
                                <Link
                                  href={step.href}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                                >
                                  <span>Open in this portal</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                              ) : (
                                <a
                                  href={step.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                                >
                                  <span>Start resource</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          </li>
                        ))}
                    </ol>
                  </div>
                )}
              </section>

              {/* Chained Career & Role Learning Plans (6 Emerging AI Roles) */}
              <LearningPlansSection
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
                                {costBadge(item.costTier)}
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
                                    <ExternalLink className="h-3.5 w-3.5" />
                                  </a>
                                  {hasDistinctHub && (
                                    <a
                                      href={item.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                                    >
                                      <span>Explore Hub</span>
                                      <ExternalLink className="h-3 w-3" />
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
                      Gemini. It includes the tracks and playbooks from this hub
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
                  className="mt-4 max-h-56 overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[var(--ink-secondary)] focus:outline-2 focus:outline-[var(--accent-teal)]"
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
                              {costBadge(item.costTier)}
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
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                            {hasDistinctHub && (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                              >
                                <span>Explore Hub</span>
                                <ExternalLink className="h-3 w-3" />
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
                      <span>Durable Reading</span>
                    </p>
                    <h2 className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                      Three books worth your time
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
                            {costBadge(book.costTier)}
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
                          <ExternalLink className="h-3.5 w-3.5" />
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
                      <span>High-Signal Media</span>
                    </p>
                    <h2 className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                      Practitioner shows &amp; engineering notes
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
                              {costBadge(v.costTier)}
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
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                            {hasDistinctHub && (
                              <a
                                href={v.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                              >
                                <span>Explore Hub</span>
                                <ExternalLink className="h-3 w-3" />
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
                            {costBadge(c.costTier)}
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
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            {hasDistinctHub && (
                              <a
                                href={c.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                              >
                                <span>Explore Hub</span>
                                <ExternalLink className="h-3 w-3" />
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

          {/* TAB 3: FULL 64-RESOURCE VIDEO & WALKTHROUGH DIRECTORY */}
          {activeTab === "directory" && (
            <div
              id="hub-panel-directory"
              role="tabpanel"
              aria-labelledby="hub-tab-directory"
              className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/65 px-5 py-3.5 text-xs sm:text-sm">
                <span className="text-[var(--ink-primary)]">
                  <strong className="font-semibold text-[var(--accent-teal-dark)]">
                    Looking for municipal policies, procurement templates, or
                    CIO benchmarks?
                  </strong>{" "}
                  Explore our dedicated Municipal &amp; Public-Sector Enablement
                  pillar.
                </span>
                <button
                  type="button"
                  onClick={() =>
                    syncUrl({ tab: "playbooks", role: "executive" })
                  }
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
                  Search all {data.resources.length} verified walkthrough videos
                  &amp; tool guides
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
                        <ExternalLink className="h-3 w-3" />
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
