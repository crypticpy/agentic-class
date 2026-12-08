"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowDownWideNarrow,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  FileText,
  Filter,
  GraduationCap,
  Info,
  Library,
  PlayCircle,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  X,
} from "lucide-react";
import {
  VIDEO_ENTRY_MIX,
  VIDEO_HUB_TOTAL,
  VIDEO_LIBRARY,
  VIDEO_WATCH_TRACK_TOTAL,
  type VideoAccessModel,
  type VideoDomainId,
  type VideoHubEntry,
  type VideoSkillTier,
  type WatchTrack,
  formatEntryMix,
} from "@data/video-library";
import { COURSE_LESSON_TOTAL } from "@data/course-outline";
import type { ResourceItem, ResourceTrack } from "@/lib/types";
import { isYouTubeUrl } from "@/lib/youtube";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { ResourceIcon, ResourceThumbnail, YouTubeLogo } from "./video";

type DomainFilter = "all" | VideoDomainId | "portal-walkthroughs";
type TierFilter = "all" | VideoSkillTier;
type SortMode = "rating" | "beginner" | "alpha";

interface VideoLibraryClientProps {
  resources: ResourceItem[];
  tracks: ResourceTrack[];
}

const VALID_DOMAINS: DomainFilter[] = [
  "all",
  ...VIDEO_LIBRARY.domains.map((d) => d.id),
  "portal-walkthroughs",
];

const VALID_PACK_IDS = new Set(VIDEO_LIBRARY.watchTracks.map((t) => t.id));

const TIER_OPTIONS: { id: TierFilter; label: string }[] = [
  { id: "all", label: "All Tiers" },
  { id: 1, label: "Tier 1: Zero-Code" },
  { id: 2, label: "Tier 2: Builder" },
  { id: 3, label: "Tier 3: Technical" },
  { id: 4, label: "Tier 4: Research / Grad" },
];

const WALKTHROUGH_TRACK_TIERS: Record<string, VideoSkillTier[]> = {
  "base-copilot": [1, 2],
  "work-recipes": [1, 2],
  "public-sector": [1, 2],
  "agents-skills-mcp": [1, 2, 3],
  "cowork-orchestration": [1, 2, 3],
  "next-level-building": [2, 3],
};

function parseDirectoryParams(params: URLSearchParams): {
  domain: DomainFilter;
  tier: TierFilter;
  query: string;
  freeOnly: boolean;
  pack: string | null;
  /** What we fell back to for link values we no longer recognize. */
  fallbacks: string[];
} {
  const fallbacks: string[] = [];
  const rawDomain = params.get("domain");
  const domain: DomainFilter =
    VALID_DOMAINS.find((d) => d === rawDomain) ?? "all";
  if (rawDomain && domain === "all" && rawDomain !== "all") {
    fallbacks.push("all subjects");
  }

  const rawTier = params.get("tier");
  let tier: TierFilter = "all";
  if (rawTier === "1" || rawTier === "2" || rawTier === "3" || rawTier === "4") {
    tier = Number(rawTier) as VideoSkillTier;
  } else if (rawTier && rawTier !== "all") {
    fallbacks.push("all skill tiers");
  }

  const query = params.get("q") ?? "";
  const freeOnly = params.get("free") === "1";
  const rawPack = params.get("pack");
  const pack =
    domain !== "portal-walkthroughs" && rawPack && VALID_PACK_IDS.has(rawPack)
      ? rawPack
      : null;
  if (rawPack && !VALID_PACK_IDS.has(rawPack)) {
    fallbacks.push("the full directory instead of a watch pack");
  }

  return { domain, tier, query, freeOnly, pack, fallbacks };
}

function primaryCtaLabel(hub: VideoHubEntry): string {
  if (isYouTubeUrl(hub.url)) return "Open on YouTube";
  if (hub.url.includes("github.com")) return "Open on GitHub";
  if (hub.kind === "official") return "Visit Official Academy";
  if (hub.kind === "university") return "Visit Open Course";
  return "Visit Website";
}

function formatTierRange(tiers: VideoSkillTier[]): string {
  if (tiers.length === 0) return "All Tiers";
  const sorted = [...tiers].sort((a, b) => a - b);
  if (sorted.length === 1) return `Tier ${sorted[0]}`;
  return `Tier ${sorted[0]} to ${sorted[sorted.length - 1]}`;
}

function formatDomainEntryCount(domainId: VideoDomainId, count: number): string {
  if (domainId === "official-academies") {
    return `${count} ${count === 1 ? "academy" : "academies"}`;
  }
  if (domainId === "open-universities") {
    return `${count} ${count === 1 ? "open course" : "open courses"}`;
  }
  return `${count} ${count === 1 ? "channel" : "channels"}`;
}

function kindMeta(kind: VideoHubEntry["kind"]): {
  label: string;
  className: string;
  Icon: typeof UserCheck;
} {
  if (kind === "official") {
    return {
      label: "Official Academy",
      className:
        "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)] border-[var(--accent-teal)]/20",
      Icon: Building2,
    };
  }
  if (kind === "university") {
    return {
      label: "Open Course",
      className:
        "bg-[var(--bg-warm-tint)] text-[var(--ink-primary)] border-[var(--border-strong)]",
      Icon: GraduationCap,
    };
  }
  return {
    label: "Creator Channel",
    className:
      "bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-subtle)]",
    Icon: UserCheck,
  };
}

function accessBadgeClass(accessModel: VideoAccessModel): string {
  switch (accessModel) {
    case "free":
      return "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)] border-[var(--safety-green-ink)]/15";
    case "free-videos-paid-labs":
    case "free-with-upsell":
      return "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)] border-[var(--safety-yellow-ink)]/20";
    case "mixed-paywall":
      return "bg-[var(--safety-red-bg)] text-[var(--accent-terracotta-dark)] border-[var(--accent-terracotta)]/20";
  }
}

function sortHubs(hubs: VideoHubEntry[], sortMode: SortMode): VideoHubEntry[] {
  const copy = [...hubs];
  if (sortMode === "alpha") {
    copy.sort((a, b) => a.name.localeCompare(b.name));
    return copy;
  }
  if (sortMode === "beginner") {
    copy.sort((a, b) => {
      const aMin = Math.min(...a.tiers);
      const bMin = Math.min(...b.tiers);
      if (aMin !== bMin) return aMin - bMin;
      if (b.rating !== a.rating) return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });
    return copy;
  }
  copy.sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    return a.name.localeCompare(b.name);
  });
  return copy;
}

function hubMatchesSearch(
  hub: VideoHubEntry,
  normalizedQuery: string,
  domainLabelMap: Map<VideoDomainId, string>
): boolean {
  if (!normalizedQuery) return true;
  const domainLabel = domainLabelMap.get(hub.domain) ?? "";
  const haystack = [
    hub.name,
    hub.summary,
    hub.scale,
    hub.accessLabel,
    hub.caveat ?? "",
    domainLabel,
    ...hub.tags,
    ...hub.standoutVideos.map((v) => v.title),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(normalizedQuery);
}

function walkthroughMatchesSearch(
  item: ResourceItem,
  normalizedQuery: string,
  trackLabelMap: Map<string, string>
): boolean {
  if (!normalizedQuery) return true;
  const trackLabel = trackLabelMap.get(item.track) ?? "";
  const haystack = [
    item.title,
    item.creator,
    item.why,
    item.format,
    trackLabel,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(normalizedQuery);
}

function HubCard({
  hub,
  domainLabel,
  showDomainPill,
}: {
  hub: VideoHubEntry;
  domainLabel: string;
  showDomainPill: boolean;
}) {
  const kind = kindMeta(hub.kind);
  const KindIcon = kind.Icon;
  const accessClass = accessBadgeClass(hub.accessModel);
  const isYT = isYouTubeUrl(hub.url);

  return (
    <article className="editorial-card editorial-card-interactive flex h-full min-w-0 flex-col justify-between p-5">
      <div className="min-w-0">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${kind.className}`}
            >
              <KindIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{kind.label}</span>
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
              {formatTierRange(hub.tiers)}
            </span>
            {showDomainPill && (
              <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                {domainLabel}
              </span>
            )}
          </div>

          <span
            aria-label={`Rated ${hub.rating.toFixed(1)} out of 5.0`}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--accent-ochre)]/25 bg-[var(--bg-amber-tint)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent-ochre)]"
          >
            <Star
              className="h-3 w-3 fill-current"
              aria-hidden="true"
            />
            <span>{hub.rating.toFixed(1)} / 5.0</span>
          </span>
        </div>

        {/* Title & Scale */}
        <h3 className="mt-3 font-editorial text-lg font-semibold leading-snug text-[var(--ink-primary)]">
          <a
            href={hub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-1.5 transition-colors hover:text-[var(--accent-teal-dark)] hover:underline underline-offset-4"
          >
            <span>{hub.name}</span>
            <ExternalLink
              className="h-3.5 w-3.5 shrink-0 translate-y-[1px] text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${accessClass}`}
          >
            {hub.accessLabel}
          </span>
          {hub.needsFreeAccount && (
            <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
              Free account needed
            </span>
          )}
          <span className="text-xs text-[var(--ink-muted)]">{hub.scale}</span>
        </div>

        {/* Plain-Language Summary */}
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {hub.summary}
        </p>

        {/* Transparent Caveat Note */}
        {hub.caveat && (
          <p className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--safety-yellow-ink)]/15 bg-[var(--bg-amber-tint)]/75 px-3 py-2 text-xs leading-relaxed text-[var(--safety-yellow-ink)]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              <strong className="font-semibold">Heads-up:</strong> {hub.caveat}
            </span>
          </p>
        )}

        {/* Standout Video Chips */}
        {hub.standoutVideos.length > 0 && (
          <div className="mt-3.5 space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              Standout starting {hub.standoutVideos.length === 1 ? "pick" : "picks"}
            </p>
            <div className="flex flex-col gap-1.5">
              {hub.standoutVideos.map((vid) => {
                const videoIsYT = isYouTubeUrl(vid.url);
                return (
                  <a
                    key={vid.url}
                    href={vid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex max-w-full items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:bg-[var(--bg-sage-tint)]/50"
                  >
                    {videoIsYT ? (
                      <YouTubeLogo className="h-3.5 w-5 shrink-0" />
                    ) : (
                      <FileText
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="min-w-0 flex-1 truncate group-hover:text-[var(--accent-teal-dark)]">
                      {vid.title}
                    </span>
                    <ExternalLink
                      className="h-3 w-3 shrink-0 text-[var(--ink-muted)]"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
        <a
          href={hub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-teal-dark)]"
        >
          {isYT && <YouTubeLogo className="h-3 w-[1.05rem]" />}
          <span>{primaryCtaLabel(hub)}</span>
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>

        {hub.secondaryUrl && hub.secondaryLabel && (
          <a
            href={hub.secondaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-teal)]"
          >
            <span>{hub.secondaryLabel}</span>
            {hub.secondaryCostLabel && (
              <span className="inline-block rounded-full bg-[var(--bg-warm-tint)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-terracotta-dark)]">
                {hub.secondaryCostLabel}
              </span>
            )}
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

function WalkthroughCard({
  video,
  trackLabel,
}: {
  video: ResourceItem;
  trackLabel: string;
}) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="editorial-card editorial-card-interactive group flex h-full min-w-0 flex-col justify-between p-4"
    >
      <div className="min-w-0">
        <ResourceThumbnail resource={video} className="mb-3" />
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-terracotta-dark)]">
            <ResourceIcon resource={video} />
            <span>
              {video.format}
              {video.duration ? ` · ${video.duration}` : ""}
            </span>
          </span>
          <span className="rounded-full bg-[var(--bg-warm-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
            {trackLabel}
          </span>
        </div>
        <h3 className="mt-2 font-editorial text-base font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-teal-dark)]">
          {video.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
          {video.creator}
        </p>
      </div>
      <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5">
        <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
          {video.why}
        </p>
        <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] group-hover:underline underline-offset-4">
          <span>
            {isYouTubeUrl(video.url) ? "Watch on YouTube" : "Open video"}
          </span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
      </div>
    </a>
  );
}

export function VideoLibraryClient({
  resources,
  tracks,
}: VideoLibraryClientProps) {
  const { state, hydrated } = useLearningProgress();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  const [domainFilter, setDomainFilter] = useState<DomainFilter>("all");
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("rating");
  const [packFilter, setPackFilter] = useState<string | null>(null);
  const [expandedPackId, setExpandedPackId] = useState<string | null>(null);
  const [expandedDomains, setExpandedDomains] = useState<
    Record<string, boolean>
  >({});
  const [showAllWalkthroughs, setShowAllWalkthroughs] = useState(false);
  // Mobile only: the subject and tier pills sit behind a "Filters" button.
  const [filtersOpen, setFiltersOpen] = useState(false);
  // Deep-link arrival: collapse the hero so the visitor lands on the results.
  const [heroCollapsed, setHeroCollapsed] = useState(false);
  const [linkFallbackNote, setLinkFallbackNote] = useState("");
  const arrivalHandled = useRef(false);
  // One Back step per search, not one per keystroke.
  const searchSessionActive = useRef(false);

  // Sync filter state from URL query params (arrival, our own pushes, Back/Forward)
  useEffect(() => {
    const parsed = parseDirectoryParams(new URLSearchParams(searchKey));
    setDomainFilter(parsed.domain);
    setTierFilter(parsed.tier);
    setSearchQuery((prev) =>
      parsed.query !== prev.trim() ? parsed.query : prev
    );
    setFreeOnly(parsed.freeOnly);
    setPackFilter(parsed.pack);

    // Everything below runs once, for the URL the visitor arrived with.
    if (arrivalHandled.current) return;
    arrivalHandled.current = true;
    if (parsed.fallbacks.length > 0) {
      setLinkFallbackNote(
        `That link has moved. Showing ${parsed.fallbacks.join(" and ")} instead.`
      );
    }
    if (
      parsed.domain !== "all" ||
      parsed.tier !== "all" ||
      parsed.freeOnly ||
      Boolean(parsed.query) ||
      Boolean(parsed.pack)
    ) {
      setHeroCollapsed(true);
      window.setTimeout(() => {
        document
          .getElementById("video-directory")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }, [searchKey]);

  useEffect(() => {
    function onPopState() {
      // Back or Forward ends the current search session, so the next
      // keystroke adds its own Back step instead of overwriting this entry.
      searchSessionActive.current = false;
      const parsed = parseDirectoryParams(
        new URLSearchParams(window.location.search)
      );
      setDomainFilter(parsed.domain);
      setTierFilter(parsed.tier);
      setSearchQuery(parsed.query);
      setFreeOnly(parsed.freeOnly);
      setPackFilter(parsed.pack);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function syncUrl(
    next: {
      domain?: DomainFilter;
      tier?: TierFilter;
      query?: string;
      freeOnly?: boolean;
      pack?: string | null;
    },
    mode: "push" | "replace" = "push"
  ) {
    const nextDomain = next.domain ?? domainFilter;
    const nextTier = next.tier ?? tierFilter;
    const nextQuery = next.query !== undefined ? next.query : searchQuery;
    const nextFree = next.freeOnly ?? freeOnly;
    const nextPack = next.pack !== undefined ? next.pack : packFilter;

    setDomainFilter(nextDomain);
    setTierFilter(nextTier);
    setSearchQuery(nextQuery);
    setFreeOnly(nextFree);
    setPackFilter(nextPack);

    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);

    if (nextDomain === "all") url.searchParams.delete("domain");
    else url.searchParams.set("domain", nextDomain);

    if (nextTier === "all") url.searchParams.delete("tier");
    else url.searchParams.set("tier", String(nextTier));

    if (!nextQuery.trim()) url.searchParams.delete("q");
    else url.searchParams.set("q", nextQuery.trim());

    if (!nextFree) url.searchParams.delete("free");
    else url.searchParams.set("free", "1");

    if (!nextPack) url.searchParams.delete("pack");
    else url.searchParams.set("pack", nextPack);

    // Any non-search change ends the current search session.
    if (next.query === undefined) searchSessionActive.current = false;

    const nextHref = `${url.pathname}${url.search}${url.hash}`;
    const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextHref === currentHref) return;
    if (mode === "replace") {
      window.history.replaceState(null, "", nextHref);
    } else {
      window.history.pushState(null, "", nextHref);
    }
  }

  function handleSearchChange(value: string) {
    // The first keystroke of a search adds one Back step; the rest update it.
    syncUrl({ query: value }, searchSessionActive.current ? "replace" : "push");
    searchSessionActive.current = true;
  }

  function handleResetFilters() {
    syncUrl({
      domain: "all",
      tier: "all",
      query: "",
      freeOnly: false,
      pack: null,
    });
    setSortMode("rating");
  }

  function handleApplyPackFilter(track: WatchTrack) {
    syncUrl({
      domain: "all",
      tier: "all",
      query: "",
      freeOnly: false,
      pack: track.id,
    });
    const target = document.getElementById("video-directory");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Lookup maps
  const hubById = useMemo(
    () => new Map(VIDEO_LIBRARY.channels.map((hub) => [hub.id, hub])),
    []
  );

  const domainLabelMap = useMemo(
    () =>
      new Map<VideoDomainId, string>(
        VIDEO_LIBRARY.domains.map((d) => [d.id, d.shortLabel])
      ),
    []
  );

  const trackLabelMap = useMemo(
    () => new Map(tracks.map((t) => [t.id, t.shortLabel])),
    [tracks]
  );

  const walkthroughVideos = useMemo(() => {
    const vids = resources.filter(
      (r) => r.mediaType === "video" && r.resourceKind !== "channel"
    );
    return [...vids].sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.title.localeCompare(b.title);
    });
  }, [resources]);

  const activePack = useMemo(
    () => VIDEO_LIBRARY.watchTracks.find((t) => t.id === packFilter) ?? null,
    [packFilter]
  );

  const activePackHubIds = useMemo(() => {
    if (!activePack) return null;
    const ids = new Set<string>();
    for (const week of activePack.weeks) {
      for (const id of week.hubIds) {
        ids.add(id);
      }
    }
    return ids;
  }, [activePack]);

  const expandedPack = useMemo(
    () =>
      VIDEO_LIBRARY.watchTracks.find((t) => t.id === expandedPackId) ?? null,
    [expandedPackId]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Base filtered hubs (before subject pill filter, so subject pill counts stay live!)
  const baseFilteredHubs = useMemo(() => {
    return VIDEO_LIBRARY.channels.filter((hub) => {
      if (activePackHubIds && !activePackHubIds.has(hub.id)) return false;
      if (tierFilter !== "all" && !hub.tiers.includes(tierFilter)) return false;
      if (freeOnly && hub.accessModel !== "free") return false;
      if (!hubMatchesSearch(hub, normalizedQuery, domainLabelMap)) return false;
      return true;
    });
  }, [activePackHubIds, tierFilter, freeOnly, normalizedQuery, domainLabelMap]);

  // Base filtered walkthrough videos (matching current search / tier / pack filters)
  const baseFilteredWalkthroughs = useMemo(() => {
    if (activePackHubIds) return [];
    return walkthroughVideos.filter((video) => {
      if (tierFilter !== "all") {
        const videoTiers = WALKTHROUGH_TRACK_TIERS[video.track] ?? [1, 2];
        if (!videoTiers.includes(tierFilter)) return false;
      }
      return walkthroughMatchesSearch(video, normalizedQuery, trackLabelMap);
    });
  }, [
    activePackHubIds,
    walkthroughVideos,
    tierFilter,
    normalizedQuery,
    trackLabelMap,
  ]);

  // Live subject counts
  const subjectCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of VIDEO_LIBRARY.domains) {
      counts[d.id] = 0;
    }
    for (const hub of baseFilteredHubs) {
      counts[hub.domain] = (counts[hub.domain] ?? 0) + 1;
    }
    counts["portal-walkthroughs"] = baseFilteredWalkthroughs.length;
    counts.all = baseFilteredHubs.length + baseFilteredWalkthroughs.length;
    return counts;
  }, [baseFilteredHubs, baseFilteredWalkthroughs]);

  // Sorted hubs matching current domain filter
  const visibleHubs = useMemo(() => {
    if (domainFilter === "portal-walkthroughs") return [];
    const subset =
      domainFilter === "all"
        ? baseFilteredHubs
        : baseFilteredHubs.filter((h) => h.domain === domainFilter);
    return sortHubs(subset, sortMode);
  }, [baseFilteredHubs, domainFilter, sortMode]);

  const visibleWalkthroughs = useMemo(() => {
    if (domainFilter !== "all" && domainFilter !== "portal-walkthroughs") {
      return [];
    }
    if (sortMode === "alpha") {
      return [...baseFilteredWalkthroughs].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }
    return baseFilteredWalkthroughs;
  }, [baseFilteredWalkthroughs, domainFilter, sortMode]);

  const isGroupedDefaultView =
    domainFilter === "all" &&
    !normalizedQuery &&
    !packFilter &&
    tierFilter === "all" &&
    !freeOnly;

  const hasActiveFilters =
    domainFilter !== "all" ||
    tierFilter !== "all" ||
    Boolean(normalizedQuery) ||
    freeOnly ||
    Boolean(packFilter);

  const activeFilterCount =
    (domainFilter !== "all" ? 1 : 0) +
    (tierFilter !== "all" ? 1 : 0) +
    (freeOnly ? 1 : 0) +
    (packFilter ? 1 : 0);

  const activePackMix = activePackHubIds
    ? formatEntryMix(
        [...activePackHubIds]
          .map((id) => hubById.get(id))
          .filter((hub): hub is VideoHubEntry => Boolean(hub))
      )
    : "";

  const groupedDomains = useMemo(() => {
    return VIDEO_LIBRARY.domains.map((domain) => ({
      domain,
      hubs: sortHubs(
        baseFilteredHubs.filter((h) => h.domain === domain.id),
        sortMode
      ),
    }));
  }, [baseFilteredHubs, sortMode]);

  const selectedDomainMeta = useMemo(
    () => VIDEO_LIBRARY.domains.find((d) => d.id === domainFilter) ?? null,
    [domainFilter]
  );

  const totalVisibleMatches = visibleHubs.length + visibleWalkthroughs.length;

  const checkedLabel = new Date(
    `${VIDEO_LIBRARY.checkedOn}T12:00:00`
  ).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const defaultWalkthroughPreview = showAllWalkthroughs
    ? visibleWalkthroughs
    : visibleWalkthroughs.slice(0, 6);

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Library", href: "/resources" },
        { label: "Video Directory" },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={COURSE_LESSON_TOTAL}
      hideProgressBar
    >
      {() => (
        <div>
          {/* Matching 2-Pill Library Sub-Bar */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] print:hidden">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
              <nav
                aria-label="Library sections"
                className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 text-xs font-semibold"
              >
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  <Library className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Courses &amp; Career Plans</span>
                </Link>
                <Link
                  href="/videos"
                  aria-current="page"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-white"
                >
                  <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Video Directory</span>
                </Link>
              </nav>
              <span className="text-xs text-[var(--ink-muted)]">
                {VIDEO_ENTRY_MIX} · Checked {checkedLabel}
              </span>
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

          {/* Calm Editorial Hero (collapsed to a title bar when you arrive from a filtered link) */}
          {heroCollapsed ? (
            <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-4">
              <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-2 px-4 sm:px-6">
                <h1 className="font-editorial text-2xl font-semibold leading-tight text-[var(--ink-primary)]">
                  Video Directory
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
                <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-sage-tint)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                  <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Library · Channels, Academies &amp; Open Courses</span>
                </p>

                <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
                  Video Directory
                </h1>

                <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)]">
                  {VIDEO_ENTRY_MIX}, plus {walkthroughVideos.length} course
                  walkthrough videos. Each link opens the YouTube channel,
                  academy, or course site in a new tab. YouTube videos play
                  without signing in; cards marked &ldquo;Free account
                  needed&rdquo; ask you to sign up first.
                </p>

                {/* Clean Stat Pills */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)]">
                    <Sparkles
                      className="h-3.5 w-3.5 text-[var(--accent-teal)]"
                      aria-hidden="true"
                    />
                    <span>
                      {VIDEO_HUB_TOTAL} Channels, Academies &amp; Open Courses
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)]">
                    <YouTubeLogo className="h-3 w-[1.05rem]" />
                    <span>{walkthroughVideos.length} Walkthrough Videos</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)]">
                    <Compass
                      className="h-3.5 w-3.5 text-[var(--accent-terracotta)]"
                      aria-hidden="true"
                    />
                    <span>{VIDEO_WATCH_TRACK_TOTAL} Starter Watch Packs</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--safety-green-ink)]/15 bg-[var(--safety-green-bg)] px-3 py-1 text-xs font-semibold text-[var(--safety-green-ink)]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Beginner to Advanced</span>
                  </span>
                </div>
              </div>
            </section>
          )}

          <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
            {/* Section 1: 3 Optional 30-Day Starter Watch Packs */}
            <section aria-labelledby="watch-packs-heading">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                    Optional Guided Playlists
                  </p>
                  <h2
                    id="watch-packs-heading"
                    className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)]"
                  >
                    30-Day Starter Watch Packs
                  </h2>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    Want a 4-week watch sequence? Pick a pack below, or scroll
                    straight to the full searchable directory.
                  </p>
                </div>
                <a
                  href="#video-directory"
                  className="text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                >
                  Jump to full directory ↓
                </a>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {VIDEO_LIBRARY.watchTracks.map((track) => {
                  const isExpanded = expandedPackId === track.id;
                  const isFiltered = packFilter === track.id;
                  const packMix = formatEntryMix(
                    [...new Set(track.weeks.flatMap((w) => w.hubIds))]
                      .map((id) => hubById.get(id))
                      .filter((hub): hub is VideoHubEntry => Boolean(hub))
                  );

                  return (
                    <article
                      key={track.id}
                      className={`editorial-card flex flex-col justify-between p-5 transition-colors ${
                        isFiltered || isExpanded
                          ? "border-[var(--accent-teal)] bg-[var(--bg-surface)] shadow-xs"
                          : ""
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
                            {track.badge}
                          </span>
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
                            {formatTierRange(track.tiers)}
                          </span>
                        </div>
                        <h3 className="mt-3 font-editorial text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                          {track.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {track.audience}
                        </p>
                        <p className="mt-2.5 text-[11px] font-medium text-[var(--ink-muted)]">
                          4-week sequence · {packMix}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedPackId(isExpanded ? null : track.id)
                          }
                          aria-expanded={isExpanded}
                          aria-controls="watch-pack-plan-panel"
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isExpanded
                              ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]"
                              : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                          }`}
                        >
                          <span>
                            {isExpanded ? "Hide plan" : "See 4-week plan"}
                          </span>
                          {isExpanded ? (
                            <ChevronUp
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronDown
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            isFiltered
                              ? syncUrl({ pack: null })
                              : handleApplyPackFilter(track)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isFiltered
                              ? "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
                              : "bg-[var(--accent-teal)] text-white hover:bg-[var(--accent-teal-dark)]"
                          }`}
                        >
                          {isFiltered ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Pack filter active</span>
                            </>
                          ) : (
                            <>
                              <Filter
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Filter directory to this pack</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Full-Width Expanded 4-Week Plan Panel */}
              {expandedPack && (
                <div
                  id="watch-pack-plan-panel"
                  className="editorial-card mt-4 border-[var(--accent-teal)]/40 bg-[var(--bg-surface)] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        {expandedPack.badge} · 4-Week Watch Sequence
                      </p>
                      <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                        {expandedPack.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleApplyPackFilter(expandedPack)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                      >
                        <Filter className="h-3 w-3" aria-hidden="true" />
                        <span>Filter directory to this pack</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setExpandedPackId(null)}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Hide plan</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3.5 md:grid-cols-2">
                    {expandedPack.weeks.map((week) => (
                      <div
                        key={week.week}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                      >
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-[var(--accent-teal)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            Week {week.week}
                          </span>
                          <h4 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                            {week.title}
                          </h4>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {week.focus}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {week.hubIds.map((hubId) => {
                            const hub = hubById.get(hubId);
                            if (!hub) return null;
                            const isYT = isYouTubeUrl(hub.url);
                            return (
                              <a
                                key={`${week.week}-${hub.id}`}
                                href={hub.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                              >
                                {isYT && (
                                  <YouTubeLogo className="h-3 w-[1.05rem] shrink-0" />
                                )}
                                <span>{hub.name}</span>
                                <ExternalLink
                                  className="h-3 w-3 shrink-0 text-[var(--ink-muted)]"
                                  aria-hidden="true"
                                />
                                <span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Section 1b: Collapsible Transparency, Rating Rubric & Paywall Guide (above directory filters) */}
            <section aria-label="Rating methodology and paywall transparency">
              <details className="editorial-card group overflow-hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                      Editorial Standards &amp; Transparency
                    </p>
                    <h2 className="mt-0.5 font-editorial text-lg font-semibold text-[var(--ink-primary)] sm:text-xl">
                      How We Rate Channels, Paywall Notes &amp; Late-2026 Shifts
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      See our 4-part rating rubric, Coursera Preview Mode
                      paywall note, free YouTube vs. paid community guidance,
                      and recent Microsoft/Google updates.
                    </p>
                  </div>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>

                <div className="space-y-6 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 px-5 py-5 sm:px-6 sm:py-6">
                  {/* Rating Rubric */}
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                      4-Part Channel Rating Rubric (Out of 5.0)
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {VIDEO_LIBRARY.ratingRubric.map((criterion) => (
                        <div
                          key={criterion.name}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[var(--ink-primary)]">
                              {criterion.name}
                            </span>
                            <span className="rounded-full bg-[var(--bg-sage-tint)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent-teal-dark)]">
                              {criterion.weight}
                            </span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {criterion.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Paywall & Ecosystem Advisories */}
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                      Paywall &amp; Ecosystem Notes
                    </h3>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      {VIDEO_LIBRARY.advisories.map((advisory) => {
                        const isWarning = advisory.tone === "warning";
                        return (
                          <div
                            key={advisory.id}
                            className={`rounded-xl border p-4 ${
                              isWarning
                                ? "border-[var(--safety-yellow-ink)]/20 bg-[var(--bg-amber-tint)]/75"
                                : "border-[var(--accent-teal)]/20 bg-[var(--bg-sage-tint)]/65"
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              {isWarning ? (
                                <AlertTriangle
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--safety-yellow-ink)]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Info
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal-dark)]"
                                  aria-hidden="true"
                                />
                              )}
                              <div>
                                <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                                  {advisory.title}
                                </h4>
                                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                                  {advisory.detail}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </details>
            </section>

            {/* Section 2: Searchable, Subject-Matter Parsed Video Directory */}
            <section
              id="video-directory"
              aria-labelledby="video-directory-heading"
              className="scroll-mt-24 space-y-6"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                  Search &amp; Filter by Subject or Skill Tier
                </p>
                <h2
                  id="video-directory-heading"
                  className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)]"
                >
                  Full Video &amp; Channel Directory
                </h2>
              </div>

              {/* Filter Control Panel */}
              <div className="editorial-card space-y-4 p-4 sm:p-5 print:hidden">
                {/* Instant Search Input */}
                <div className="relative">
                  <label htmlFor="video-directory-search" className="sr-only">
                    Search channels, academies, open courses, and walkthrough
                    videos
                  </label>
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    id="video-directory-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    onBlur={() => {
                      searchSessionActive.current = false;
                    }}
                    placeholder="Search by name or tool, like Excel, Claude Code, n8n, Stanford..."
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] py-2.5 pr-10 pl-10 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => syncUrl({ query: "" })}
                      aria-label="Clear search query"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Mobile: subject and tier pills tuck behind one Filters button */}
                <button
                  type="button"
                  onClick={() => setFiltersOpen((prev) => !prev)}
                  aria-expanded={filtersOpen}
                  aria-controls="video-filter-controls"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] sm:hidden"
                >
                  <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Filters
                    {activeFilterCount > 0 ? ` (${activeFilterCount} on)` : ""}
                  </span>
                  {filtersOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                <div
                  id="video-filter-controls"
                  className={`${filtersOpen ? "block" : "hidden"} space-y-4 sm:block`}
                >
                  {/* Subject-Matter Category Pills */}
                  <div
                    role="group"
                    aria-label="Filter by subject matter"
                    className="flex flex-wrap gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => syncUrl({ domain: "all" })}
                      aria-pressed={domainFilter === "all"}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        domainFilter === "all"
                          ? "bg-[var(--accent-teal)] text-white shadow-xs"
                          : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span>All</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                          domainFilter === "all"
                            ? "bg-white/20 text-white"
                            : "bg-[var(--bg-warm-tint)] text-[var(--ink-muted)]"
                        }`}
                      >
                        {subjectCounts.all}
                      </span>
                    </button>

                    {VIDEO_LIBRARY.domains.map((domain) => {
                      const isSelected = domainFilter === domain.id;
                      const count = subjectCounts[domain.id] ?? 0;
                      return (
                        <button
                          key={domain.id}
                          type="button"
                          onClick={() => syncUrl({ domain: domain.id })}
                          aria-pressed={isSelected}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            isSelected
                              ? "bg-[var(--accent-teal)] text-white shadow-xs"
                              : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                          }`}
                        >
                          <span>{domain.shortLabel}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                              isSelected
                                ? "bg-white/20 text-white"
                                : "bg-[var(--bg-warm-tint)] text-[var(--ink-muted)]"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() =>
                        syncUrl({
                          domain: "portal-walkthroughs",
                          pack: null,
                        })
                      }
                      aria-pressed={domainFilter === "portal-walkthroughs"}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        domainFilter === "portal-walkthroughs"
                          ? "bg-[var(--accent-terracotta)] text-white shadow-xs"
                          : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span>Course Walkthroughs</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                          domainFilter === "portal-walkthroughs"
                            ? "bg-white/20 text-white"
                            : "bg-[var(--bg-warm-tint)] text-[var(--ink-muted)]"
                        }`}
                      >
                        {subjectCounts["portal-walkthroughs"] ?? 0}
                      </span>
                    </button>
                  </div>

                  {/* Compact Secondary Filter Row: Skill Tiers + 100% Free Toggle + Sort */}
                  <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        role="group"
                        aria-label="Filter by skill tier"
                        className="flex flex-wrap items-center gap-1.5"
                      >
                        {TIER_OPTIONS.map((opt) => {
                          const isSelected = tierFilter === opt.id;
                          return (
                            <button
                              key={String(opt.id)}
                              type="button"
                              onClick={() => syncUrl({ tier: opt.id })}
                              aria-pressed={isSelected}
                              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                                isSelected
                                  ? "bg-[var(--ink-primary)] text-white"
                                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => syncUrl({ freeOnly: !freeOnly })}
                          aria-pressed={freeOnly}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                            freeOnly
                              ? "border-[var(--safety-green-ink)]/30 bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                              : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                          }`}
                        >
                          <span
                            className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                              freeOnly
                                ? "border-[var(--safety-green-ink)] bg-[var(--safety-green-ink)] text-white"
                                : "border-[var(--border-strong)] bg-white"
                            }`}
                            aria-hidden="true"
                          >
                            {freeOnly && <Check className="h-2.5 w-2.5" />}
                          </span>
                          <span>100% Free Only</span>
                        </button>

                        <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
                          <ArrowDownWideNarrow
                            className="h-3.5 w-3.5 text-[var(--ink-muted)]"
                            aria-hidden="true"
                          />
                          <span className="sr-only">Sort directory</span>
                          <select
                            value={sortMode}
                            onChange={(e) =>
                              setSortMode(e.target.value as SortMode)
                            }
                            aria-label="Sort directory"
                            className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] focus:border-[var(--accent-teal)] focus:outline-none"
                          >
                            <option value="rating">Highest Rated</option>
                            <option value="beginner">Beginner First</option>
                            <option value="alpha">A to Z</option>
                          </select>
                        </label>
                      </div>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--ink-muted)]">
                      Tier 1 Zero-Code = everyday office tools · Tier 2 Builder =
                      no-code apps &amp; workflows · Tier 3 Technical = Python
                      &amp; code · Tier 4 Research / Grad = university lectures
                    </p>
                  </div>
                </div>
              </div>

              {/* Active Pack Filter Banner */}
              {activePack && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)] px-4 py-3 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-2 text-[var(--ink-primary)]">
                    <Compass
                      className="h-4 w-4 shrink-0 text-[var(--accent-teal-dark)]"
                      aria-hidden="true"
                    />
                    <span>
                      Filtered to{" "}
                      <strong className="font-semibold text-[var(--accent-teal-dark)]">
                        {activePack.badge}: {activePack.title}
                      </strong>{" "}
                      ({activePackMix})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => syncUrl({ pack: null })}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)] hover:bg-[var(--bg-canvas)]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear pack filter</span>
                  </button>
                </div>
              )}

              {/* Active Filter Match Count Bar */}
              {hasActiveFilters && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
                  <p>
                    Showing{" "}
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      {totalVisibleMatches}
                    </strong>{" "}
                    {totalVisibleMatches === 1 ? "result" : "results"}
                    {normalizedQuery ? ` for "${searchQuery.trim()}"` : ""}
                    {tierFilter !== "all" ? ` in Tier ${tierFilter}` : ""}
                    {freeOnly ? " · 100% Free only" : ""}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset filters</span>
                  </button>
                </div>
              )}

              {/* DIRECTORY CONTENT */}
              {isGroupedDefaultView ? (
                <div className="space-y-10">
                  {groupedDomains.map(({ domain, hubs }) => {
                    if (hubs.length === 0) return null;
                    const isDomainExpanded = Boolean(
                      expandedDomains[domain.id]
                    );
                    const displayedHubs = isDomainExpanded
                      ? hubs
                      : hubs.slice(0, 4);
                    const domainShort = domain.shortLabel;

                    return (
                      <section
                        key={domain.id}
                        aria-labelledby={`domain-heading-${domain.id}`}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3
                                id={`domain-heading-${domain.id}`}
                                className="font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl"
                              >
                                {domain.label}
                              </h3>
                              <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                                {formatDomainEntryCount(domain.id, hubs.length)}
                              </span>
                            </div>
                            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                              {domain.description}
                            </p>
                          </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          {displayedHubs.map((hub) => (
                            <HubCard
                              key={hub.id}
                              hub={hub}
                              domainLabel={domainShort}
                              showDomainPill={false}
                            />
                          ))}
                        </div>

                        {hubs.length > 4 && (
                          <div className="pt-1 text-center">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedDomains((prev) => ({
                                  ...prev,
                                  [domain.id]: !prev[domain.id],
                                }))
                              }
                              aria-expanded={isDomainExpanded}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:bg-[var(--bg-sage-tint)]/50"
                            >
                              <span>
                                {isDomainExpanded
                                  ? `Show top 4 in ${domainShort}`
                                  : `Show all ${hubs.length} in ${domainShort}`}
                              </span>
                              {isDomainExpanded ? (
                                <ChevronUp
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <ChevronDown
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </div>
                        )}
                      </section>
                    );
                  })}

                  {/* Course Walkthrough Videos Section (Progressive Disclosure: Top 6 + Expand) */}
                  {visibleWalkthroughs.length > 0 && (
                    <section
                      aria-labelledby="walkthroughs-heading"
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3
                              id="walkthroughs-heading"
                              className="font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl"
                            >
                              Course Walkthrough Videos
                            </h3>
                            <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                              {visibleWalkthroughs.length} videos
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                            Hand-picked direct YouTube walkthroughs used across
                            our Core Course, Work Recipes, and Starter App
                            tracks.
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {defaultWalkthroughPreview.map((vid) => (
                          <WalkthroughCard
                            key={vid.id}
                            video={vid}
                            trackLabel={
                              trackLabelMap.get(vid.track) ?? "Walkthrough"
                            }
                          />
                        ))}
                      </div>

                      {visibleWalkthroughs.length > 6 && (
                        <div className="pt-2 text-center">
                          <button
                            type="button"
                            onClick={() =>
                              setShowAllWalkthroughs((prev) => !prev)
                            }
                            aria-expanded={showAllWalkthroughs}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:bg-[var(--bg-sage-tint)]/50"
                          >
                            <span>
                              {showAllWalkthroughs
                                ? "Show top 6 walkthrough videos"
                                : `Show all ${visibleWalkthroughs.length} walkthrough videos`}
                            </span>
                            {showAllWalkthroughs ? (
                              <ChevronUp
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <ChevronDown
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </div>
                      )}
                    </section>
                  )}
                </div>
              ) : totalVisibleMatches === 0 ? (
                /* Zero-Matches Calm Empty State */
                <div className="editorial-card p-8 text-center">
                  <p className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                    No matching channels or videos found
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[var(--ink-secondary)]">
                    Try broadening your search keyword, switching back to All
                    Tiers, or turning off the 100% Free filter.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset filters</span>
                  </button>
                </div>
              ) : (
                /* Filtered / Single-Subject Immediate Results */
                <div className="space-y-8">
                  {selectedDomainMeta && (
                    <div className="border-b border-[var(--border-subtle)] pb-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                          {selectedDomainMeta.label}
                        </h3>
                        <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                          {formatDomainEntryCount(
                            selectedDomainMeta.id,
                            visibleHubs.length
                          )}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                        {selectedDomainMeta.description}
                      </p>
                    </div>
                  )}

                  {visibleHubs.length > 0 && (
                    <div className="space-y-4">
                      {!selectedDomainMeta && (
                        <h3 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                          Channels, Academies &amp; Open Courses (
                          {visibleHubs.length})
                        </h3>
                      )}
                      <div className="grid gap-4 md:grid-cols-2">
                        {visibleHubs.map((hub) => (
                          <HubCard
                            key={hub.id}
                            hub={hub}
                            domainLabel={domainLabelMap.get(hub.domain) ?? ""}
                            showDomainPill={domainFilter === "all"}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {visibleWalkthroughs.length > 0 && (
                    <div className="space-y-4">
                      <div className="border-b border-[var(--border-subtle)] pb-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                            Course Walkthrough Videos
                          </h3>
                          <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                            {visibleWalkthroughs.length}{" "}
                            {visibleWalkthroughs.length === 1
                              ? "video"
                              : "videos"}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                          Direct YouTube walkthroughs curated for hands-on
                          workplace tasks and starter apps.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {visibleWalkthroughs.map((vid) => (
                          <WalkthroughCard
                            key={vid.id}
                            video={vid}
                            trackLabel={
                              trackLabelMap.get(vid.track) ?? "Walkthrough"
                            }
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
