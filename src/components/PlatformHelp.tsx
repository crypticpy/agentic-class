"use client";

import platformMapData from "@data/platform-map.json";
import type {
  CapabilityId,
  PlatformId,
  PlatformMap,
} from "@/lib/types";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { NotebookVsProject } from "./Explainers";

const PLATFORM_MAP = platformMapData as unknown as PlatformMap;

export const PLATFORMS: { id: PlatformId; label: string }[] = [
  { id: "copilot", label: "Microsoft Copilot" },
  { id: "chatgpt", label: "ChatGPT" },
  { id: "claude", label: "Claude" },
  { id: "gemini", label: "Google Gemini" },
];

export function platformLabel(id: PlatformId): string {
  return PLATFORMS.find((p) => p.id === id)?.label ?? id;
}

const FREE_LABEL = {
  yes: "Free",
  limited: "Free, with limits",
  no: "Paid plan",
} as const;

interface PlatformHelpProps {
  platform: PlatformId | null;
  onSelectPlatform: (platform: PlatformId) => void;
  /** Feature types this exercise relies on. */
  capabilities: CapabilityId[];
  /** Notes that apply to this exercise only. */
  notes?: Partial<Record<PlatformId, string>>;
  className?: string;
}

/**
 * "Which AI tool are you using?" picker plus what each needed feature is
 * called, and where it lives, on the chosen tool. The choice is remembered.
 */
export function PlatformHelp({
  platform,
  onSelectPlatform,
  capabilities,
  notes,
  className = "",
}: PlatformHelpProps) {
  const rows = capabilities
    .map((id) => ({ id, capability: PLATFORM_MAP.capabilities[id] }))
    .filter((row) => row.capability);
  const note = platform ? notes?.[platform] : undefined;

  if (rows.length === 0 && !notes) return null;

  return (
    <div
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-sm font-semibold text-[var(--ink-primary)]">
          Which AI tool are you using?
        </p>
        <div
          role="tablist"
          aria-label="Your AI tool"
          onKeyDown={onTabListKeyDown}
          className="flex flex-wrap gap-1.5"
        >
          {PLATFORMS.map((p) => {
            const selected = platform === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected || (!platform && p.id === "copilot") ? 0 : -1}
                onClick={() => onSelectPlatform(p.id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  selected
                    ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white"
                    : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {!platform && (
        <p className="mt-2 text-sm text-[var(--ink-secondary)]">
          Pick one and we&apos;ll show what each feature is called there, and
          anything that works differently. We&apos;ll remember your choice.
        </p>
      )}

      {capabilities.some(
        (id) => id === "grounded-workspace" || id === "project-space"
      ) && <NotebookVsProject className="mt-3" />}

      {platform && (
        <div className="mt-3 space-y-2.5 text-sm leading-relaxed">
          {note && (
            <p className="rounded-lg bg-[var(--bg-amber-tint)] px-3 py-2 text-[var(--ink-primary)]">
              <strong className="font-semibold">
                For this exercise on {platformLabel(platform)}:
              </strong>{" "}
              {note}
            </p>
          )}
          {rows.map(({ id, capability }) => {
            const feature = capability![platform];
            return (
              <div key={id}>
                <p className="text-[var(--ink-primary)]">
                  <span className="text-[var(--ink-secondary)]">
                    {capability!.plain.replace(/\.$/, "")}:
                  </span>{" "}
                  <strong className="font-semibold">{feature.name}</strong>{" "}
                  <span className="ml-1 rounded-full bg-[var(--bg-warm-tint)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                    {FREE_LABEL[feature.freeTier]}
                  </span>
                </p>
                <p className="text-[var(--ink-secondary)]">
                  {feature.whereToFind}
                  {feature.planNote ? ` · ${feature.planNote}` : ""}
                </p>
                {feature.caveat && (
                  <p className="text-[var(--ink-secondary)]">
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      Good to know:
                    </strong>{" "}
                    {feature.caveat}{" "}
                    {feature.sourceUrl && (
                      <a
                        href={feature.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                      >
                        Official help ↗
                      </a>
                    )}
                  </p>
                )}
                {!feature.caveat && feature.sourceUrl && (
                  <a
                    href={feature.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                  >
                    Official help ↗
                  </a>
                )}
              </div>
            );
          })}
          {rows.length > 0 && (
            <p className="text-xs text-[var(--ink-muted)]">
              Names and menus change often. Checked{" "}
              {new Date(`${PLATFORM_MAP.checkedOn}T12:00:00`).toLocaleDateString(
                "en-US",
                { month: "long", year: "numeric" }
              )}
              ; if yours looks different, the official help link is the best
              guide.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
