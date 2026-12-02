"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  GraduationCap,
  Hammer,
  Library,
  Lightbulb,
  MessagesSquare,
  Search,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from "lucide-react";
import {
  LEARNING_HUB,
  LEARNING_HUB_PROGRAM_TOTAL,
  type LearningHubTrackId,
} from "@data/learning-hub";
import { COURSE_LESSON_TOTAL } from "@data/course-outline";
import type { PortalData } from "@/lib/portalData";
import { copyText } from "@/lib/clipboard";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { PublicSectorCorner } from "./library/PublicSectorCorner";
import { ResourceDirectory } from "./library/ResourceDirectory";

type HubTab = "certifications" | "voices" | "directory";

interface LearningHubClientProps {
  data: PortalData;
}

const VALID_TABS: HubTab[] = ["certifications", "voices", "directory"];
const VALID_TRACKS: LearningHubTrackId[] = [
  "foundations",
  "personal-agents",
  "strategy-governance",
  "it-leadership",
];

function parseHubLocation(params: URLSearchParams): {
  tab: HubTab;
  track: "all" | LearningHubTrackId;
} {
  const rawTab = params.get("tab") as HubTab | null;
  const rawTrack = params.get("track") as LearningHubTrackId | null;
  const track =
    rawTrack && VALID_TRACKS.includes(rawTrack) ? rawTrack : "all";
  if (rawTab && VALID_TABS.includes(rawTab)) {
    return { tab: rawTab, track: rawTab === "certifications" ? track : "all" };
  }
  return { tab: "certifications", track };
}

export function LearningHubClient({ data }: LearningHubClientProps) {
  const { state, hydrated } = useLearningProgress();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  const [activeTab, setActiveTab] = useState<HubTab>("certifications");
  const [selectedTrack, setSelectedTrack] = useState<
    "all" | LearningHubTrackId
  >("all");
  const [directoryQuery, setDirectoryQuery] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  // Sync with Next.js URL params (covers top nav clicks, deep links, and resets)
  useEffect(() => {
    const parsed = parseHubLocation(new URLSearchParams(searchKey));
    setActiveTab(parsed.tab);
    setSelectedTrack(parsed.track);
    if (!searchKey) {
      setDirectoryQuery("");
    }
  }, [searchKey]);

  // Sync with browser Back and Forward buttons
  useEffect(() => {
    function onPopState() {
      const parsed = parseHubLocation(
        new URLSearchParams(window.location.search)
      );
      setActiveTab(parsed.tab);
      setSelectedTrack(parsed.track);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function selectTab(nextTab: HubTab) {
    if (nextTab === activeTab && selectedTrack === "all") return;
    setActiveTab(nextTab);
    setSelectedTrack("all");
    const url = new URL(window.location.href);
    url.searchParams.delete("track");
    if (nextTab === "certifications") {
      url.searchParams.delete("tab");
    } else {
      url.searchParams.set("tab", nextTab);
    }
    window.history.pushState(null, "", url.toString());
  }

  function selectTrack(nextTrack: "all" | LearningHubTrackId) {
    if (activeTab === "certifications" && nextTrack === selectedTrack) return;
    setActiveTab("certifications");
    setSelectedTrack(nextTrack);
    const url = new URL(window.location.href);
    url.searchParams.delete("tab");
    if (nextTrack === "all") {
      url.searchParams.delete("track");
    } else {
      url.searchParams.set("track", nextTrack);
    }
    window.history.pushState(null, "", url.toString());
  }

  const visibleTracks = useMemo(
    () =>
      selectedTrack === "all"
        ? LEARNING_HUB.tracks
        : LEARNING_HUB.tracks.filter((t) => t.id === selectedTrack),
    [selectedTrack]
  );

  const visibleProgramCount = useMemo(
    () => visibleTracks.reduce((sum, t) => sum + t.items.length, 0),
    [visibleTracks]
  );

  const mainTracks = useMemo(
    () => data.tracks.filter((t) => t.id !== "public-sector"),
    [data.tracks]
  );
  const publicSectorItems = useMemo(
    () => data.resources.filter((r) => r.track === "public-sector"),
    [data.resources]
  );

  const filteredDirectoryResources = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    if (!q) return data.resources;
    return data.resources.filter((r) =>
      `${r.title} ${r.creator} ${r.why} ${r.format} ${r.track}`
        .toLowerCase()
        .includes(q)
    );
  }, [data.resources, directoryQuery]);

  const checkedLabel = new Date(
    `${LEARNING_HUB.checkedOn}T12:00:00`
  ).toLocaleDateString("en-US", { month: "long", year: "numeric" });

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
      {({ openTranslator }) => (
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          {/* Editorial Hero */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-warm-tint)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                <Library className="h-3.5 w-3.5" />
                <span>External Learning Hub · Checked {checkedLabel}</span>
              </p>
              <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
                Certifications, Courses, Books &amp; Trusted Voices
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                Looking to go beyond this site with formal credentials,
                leadership governance frameworks, technical certifications, or
                hype-free voices to follow? Everything here is curated for real
                workplace impact across four tracks: Foundations, Personal AI
                Agents, Governance &amp; Risk, and IT Leadership.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)]">
                <span>
                  {LEARNING_HUB_PROGRAM_TOTAL} curated programs ·{" "}
                  {LEARNING_HUB.books.length} books ·{" "}
                  {data.resources.length} verified videos &amp; guides
                </span>
                <Link
                  href="/field-guide?topic=leading-and-governing-ai"
                  className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                >
                  Read: Leading &amp; Governing AI →
                </Link>
              </div>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm lg:col-span-5">
              <Image
                src="/images/learning-hub-hero.webp"
                alt="Warm editorial illustration of a study desk with stacked books, a compass, a ribboned certificate scroll, a mug, and a tablet showing a learning path."
                width={1376}
                height={768}
                priority
                className="h-auto w-full rounded-xl"
              />
            </figure>
          </div>

          {/* Honest Framing Callout with Direct Practice Links */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-amber-tint)]/65 p-4 sm:p-5">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-ochre)]" />
            <div className="text-sm leading-relaxed text-[var(--ink-primary)]">
              <strong className="font-semibold">
                {LEARNING_HUB.portfolioVsCert.heading}:
              </strong>{" "}
              <span className="text-[var(--ink-secondary)]">
                {LEARNING_HUB.portfolioVsCert.body}
              </span>
              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                >
                  <Hammer className="h-3.5 w-3.5" />
                  <span>Try a 4-step Work Recipe →</span>
                </Link>
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-1 text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  <span>Grab a Starter Skill →</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Focused Hub Tabs */}
          <div
            role="tablist"
            aria-label="External Learning Hub sections"
            onKeyDown={onTabListKeyDown}
            className="mt-8 flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-3 print:hidden"
          >
            {[
              {
                id: "certifications" as const,
                label: `Certifications & Paths (${LEARNING_HUB_PROGRAM_TOTAL})`,
                Icon: Award,
              },
              {
                id: "voices" as const,
                label: `Books, Voices & Communities (${LEARNING_HUB.books.length + LEARNING_HUB.voicesAndCommunities.length})`,
                Icon: Users,
              },
              {
                id: "directory" as const,
                label: `All ${data.resources.length} Verified Videos & Guides`,
                Icon: BookOpen,
              },
            ].map((tab) => {
              const Icon = tab.Icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`hub-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`hub-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    selected
                      ? "bg-[var(--accent-teal)] text-white shadow-xs"
                      : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Certifications & Structured Paths */}
          {activeTab === "certifications" && (
            <div
              id="hub-panel-certifications"
              role="tabpanel"
              aria-labelledby="hub-tab-certifications"
              className="mt-6 space-y-8"
            >
              {/* Scannable Quick-Pick by Role */}
              <details className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 print:open">
                <summary className="flex cursor-pointer items-center justify-between gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                  <span className="inline-flex items-center gap-2">
                    <Compass className="h-4 w-4 text-[var(--accent-teal)]" />
                    <span>Quick-Pick by Role (Which path fits my job?)</span>
                  </span>
                  <span className="text-xs font-medium text-[var(--accent-teal-dark)]">
                    5 role matches
                  </span>
                </summary>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {LEARNING_HUB.quickPickByRole.map((row) => (
                    <button
                      key={row.role}
                      type="button"
                      onClick={() => selectTrack(row.trackId)}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-left transition-colors hover:border-[var(--accent-teal)]"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                        {row.role}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">
                        {row.pick}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                        {row.why}
                      </p>
                    </button>
                  ))}
                </div>
              </details>

              {/* 4-Track Filter Strip */}
              <div className="space-y-2 print:hidden">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={selectedTrack === "all"}
                    onClick={() => selectTrack("all")}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selectedTrack === "all"
                        ? "bg-[var(--accent-terracotta)] text-white"
                        : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)]"
                    }`}
                  >
                    All 4 Tracks ({LEARNING_HUB_PROGRAM_TOTAL})
                  </button>
                  {LEARNING_HUB.tracks.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      aria-pressed={selectedTrack === track.id}
                      onClick={() => selectTrack(track.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        selectedTrack === track.id
                          ? "bg-[var(--accent-terracotta)] text-white"
                          : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)]"
                      }`}
                    >
                      {track.label} ({track.items.length})
                    </button>
                  ))}
                </div>
                <p
                  aria-live="polite"
                  className="text-xs text-[var(--ink-muted)]"
                >
                  Showing {visibleProgramCount} curated{" "}
                  {visibleProgramCount === 1 ? "program" : "programs"} across{" "}
                  {visibleTracks.length}{" "}
                  {visibleTracks.length === 1 ? "track" : "tracks"}. Naming a
                  course or certification here is for orientation, not an
                  endorsement; verify current exam codes, fees, and
                  prerequisites on the official page.
                </p>
              </div>

              {/* Track Sections */}
              <div className="space-y-8">
                {visibleTracks.map((track) => (
                  <section
                    key={track.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal)]">
                          {track.audience}
                        </p>
                        <h2 className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                          {track.label}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {track.summary}
                    </p>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {track.items.map((item) => {
                        const cardBody = (
                          <>
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
                                  {item.kind}
                                </span>
                                <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                                  {item.level}
                                </span>
                              </div>
                              <h3 className="mt-2.5 flex items-start justify-between gap-2 font-editorial text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-teal-dark)] group-hover:underline">
                                <span>{item.title}</span>
                                {item.internalHref ? (
                                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                                ) : (
                                  <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                                )}
                              </h3>
                              <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
                                {item.provider}
                              </p>
                              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                                {item.bestFor}
                              </p>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--ink-muted)]">
                              <span className="font-semibold text-[var(--ink-secondary)]">
                                {item.cost}
                              </span>
                              {item.effort && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {item.effort}
                                </span>
                              )}
                              {item.prereq && item.prereq !== "None" && (
                                <span className="rounded-full bg-[var(--bg-amber-tint)] px-2 py-0.5 font-medium text-[var(--safety-yellow-ink)]">
                                  Prereq: {item.prereq}
                                </span>
                              )}
                            </div>
                          </>
                        );

                        return item.internalHref ? (
                          <Link
                            key={item.title}
                            href={item.internalHref}
                            className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-teal)]"
                          >
                            {cardBody}
                          </Link>
                        ) : (
                          <a
                            key={item.title}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-teal)]"
                          >
                            {cardBody}
                          </a>
                        );
                      })}
                    </div>

                    {/* Track-to-Practice Bridge */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 px-4 py-3 text-xs">
                      <span className="text-[var(--ink-secondary)]">
                        <strong className="font-semibold text-[var(--ink-primary)]">
                          Pair with practice here:
                        </strong>{" "}
                        {track.practiceNote}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        {track.practiceLinks.map((pl) => (
                          <Link
                            key={pl.href}
                            href={pl.href}
                            className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                          >
                            {pl.label} →
                          </Link>
                        ))}
                      </div>
                    </div>

                    {track.id === "strategy-governance" && (
                      <PublicSectorCorner items={publicSectorItems} />
                    )}
                  </section>
                ))}
              </div>

              {/* Self-Contained 90-Day Study Plan Coach Prompt */}
              <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
                      <MessagesSquare className="h-3.5 w-3.5" />
                      <span>Personalize Your Path</span>
                    </p>
                    <h2 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      Build Your 90-Day Study &amp; Certification Plan with AI
                    </h2>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      Not sure which track or credential fits your role best?
                      Paste this self-contained prompt into a fresh chat in
                      Copilot, ChatGPT, Claude, or Gemini to build a 90-day
                      study plan (plus an optional funding justification for
                      your director).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyText(
                        LEARNING_HUB.studyPlanCoachPrompt
                      );
                      setCopyStatus(ok ? "copied" : "failed");
                      window.setTimeout(() => setCopyStatus("idle"), 2400);
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)] print:hidden"
                  >
                    {copyStatus === "copied" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span aria-live="polite">
                      {copyStatus === "copied"
                        ? "Copied"
                        : copyStatus === "failed"
                          ? "Copy manually below"
                          : "Copy Study-Plan Prompt"}
                    </span>
                  </button>
                </div>

                <pre
                  tabIndex={0}
                  className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 font-sans text-xs leading-relaxed text-[var(--ink-primary)] print:max-h-none print:overflow-visible"
                >
                  {LEARNING_HUB.studyPlanCoachPrompt}
                </pre>
              </section>
            </div>
          )}

          {/* TAB 2: Books, Trusted Voices, Communities & Field Notes */}
          {activeTab === "voices" && (
            <div
              id="hub-panel-voices"
              role="tabpanel"
              aria-labelledby="hub-tab-voices"
              className="mt-6 space-y-8"
            >
              {/* Practical Books */}
              <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                  Practical Books Worth Reading
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Durable ideas that stay useful even as models and menus change
                  every few months.
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {LEARNING_HUB.books.map((book) => (
                    <a
                      key={book.title}
                      href={book.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-teal)]"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                          {book.author}
                        </p>
                        <h3 className="mt-1 flex items-start justify-between gap-2 font-editorial text-base font-semibold text-[var(--ink-primary)] group-hover:underline">
                          <span>{book.title}</span>
                          <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {book.bestFor}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </section>

              {/* Trusted Voices & Communities */}
              <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                  Trusted Voices, Newsletters &amp; Communities
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Signal over hype: practitioners, researchers, and public-sector
                  peers sharing real experiments, templates, and honest limits.
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {LEARNING_HUB.voicesAndCommunities.map((voice) => (
                    <a
                      key={voice.name}
                      href={voice.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-teal)]"
                    >
                      <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
                        {voice.kind}
                      </span>
                      <h3 className="mt-2 flex items-start justify-between gap-2 font-editorial text-base font-semibold text-[var(--ink-primary)] group-hover:underline">
                        <span>{voice.name}</span>
                        <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {voice.whyFollow}
                      </p>
                    </a>
                  ))}
                </div>
              </section>

              {/* Lessons From Practice */}
              {LEARNING_HUB.fieldNotes.length > 0 && (
                <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/60 p-5 sm:p-6">
                  <h2 className="inline-flex items-center gap-1.5 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                    <Compass className="h-4 w-4 text-[var(--accent-teal)]" />
                    <span>Lessons From Real Workplace Rollouts</span>
                  </h2>
                  <div className="mt-3 grid gap-4 md:grid-cols-3">
                    {LEARNING_HUB.fieldNotes.map((note) => (
                      <div
                        key={note.title}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                      >
                        <h3 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                          {note.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {note.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {/* TAB 3: Full Verified Video & Guide Directory */}
          {activeTab === "directory" && (
            <div
              id="hub-panel-directory"
              role="tabpanel"
              aria-labelledby="hub-tab-directory"
              className="mt-6 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                    All {data.resources.length} Verified Videos &amp; Official
                    Guides
                  </h2>
                  <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                    Every supporting video and official documentation link used
                    across The Course and Work Recipes, grouped by topic.
                  </p>
                </div>
                <div className="relative w-full sm:w-72 print:hidden">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
                  <input
                    type="search"
                    value={directoryQuery}
                    onChange={(e) => setDirectoryQuery(e.target.value)}
                    placeholder="Filter by tool, topic, or creator..."
                    aria-label="Filter verified videos and guides"
                    className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] py-1.5 pr-8 pl-9 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
                  />
                  {directoryQuery && (
                    <button
                      type="button"
                      onClick={() => setDirectoryQuery("")}
                      aria-label="Clear filter"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {directoryQuery.trim() ? (
                <>
                  <p
                    aria-live="polite"
                    className="text-xs text-[var(--ink-muted)]"
                  >
                    Found {filteredDirectoryResources.length} matching{" "}
                    {filteredDirectoryResources.length === 1
                      ? "resource"
                      : "resources"}{" "}
                    for &ldquo;{directoryQuery.trim()}&rdquo;.
                  </p>
                  {filteredDirectoryResources.length === 0 ? (
                    <p className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center text-sm text-[var(--ink-muted)]">
                      No verified videos or guides match &ldquo;{directoryQuery}
                      &rdquo;.
                    </p>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {filteredDirectoryResources.map((item) => (
                        <a
                          key={item.id}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-teal)]"
                        >
                          <div>
                            <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                              {item.format} · {item.creator}
                              {item.duration ? ` · ${item.duration}` : ""}
                            </span>
                            <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)] group-hover:underline">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                              {item.why}
                            </p>
                          </div>
                          <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <ResourceDirectory
                    tracks={mainTracks}
                    resources={data.resources}
                  />
                  <PublicSectorCorner items={publicSectorItems} />
                </>
              )}
            </div>
          )}

          {/* Bottom Portal Bridge */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 print:hidden">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/field-guide?topic=leading-and-governing-ai"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                <span>Leading &amp; Governing AI</span>
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
              >
                <Hammer className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                <span>Browse Work Recipes</span>
              </Link>
              <button
                type="button"
                onClick={() => openTranslator()}
                className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
              >
                Open Buzzwords
              </button>
            </div>
            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Start Hands-On Practice</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
