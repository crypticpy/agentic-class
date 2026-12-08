"use client";

import agentToolMapData from "@data/agent-tool-map.json";
import type { AgentToolId, AgentToolMap } from "@/lib/types";
import { onTabListKeyDown } from "@/lib/tabKeys";

const TOOL_MAP = agentToolMapData as unknown as AgentToolMap;

interface AgentToolHelpProps {
  tool: AgentToolId | null;
  onSelectTool: (tool: AgentToolId) => void;
  /** Topics this screen relies on (keys of data/agent-tool-map.json). */
  topics: string[];
  className?: string;
  hideChooserHint?: boolean;
}

/**
 * "Which agent tool are you using?" picker for Build Bigger Projects, plus
 * what each needed feature is called on the chosen tool. The choice is
 * remembered.
 */
export function AgentToolHelp({
  tool,
  onSelectTool,
  topics,
  className = "",
  hideChooserHint = false,
}: AgentToolHelpProps) {
  const rows = topics
    .map((id) => ({ id, topic: TOOL_MAP.topics[id] }))
    .filter((row) => row.topic);
  if (rows.length === 0) return null;

  return (
    <div
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-sm font-semibold text-[var(--ink-primary)]">
          Which agent tool are you using?
        </p>
        <div
          role="tablist"
          aria-label="Your agent tool"
          onKeyDown={onTabListKeyDown}
          className="flex flex-wrap gap-1.5"
        >
          {TOOL_MAP.tools.map((t, index) => {
            const selected = tool === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected || (!tool && index === 0) ? 0 : -1}
                onClick={() => onSelectTool(t.id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  selected
                    ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white"
                    : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {!tool && (
        <p className="mt-2 text-sm text-[var(--ink-secondary)]">
          Pick your tool and we&apos;ll show what each feature is called in it.
          We&apos;ll remember your choice.
          {!hideChooserHint && " Not sure yet? Screen 0.2 helps you choose."}
        </p>
      )}

      {tool && (
        <div className="mt-3 space-y-2.5 text-sm leading-relaxed">
          {rows.map(({ id, topic }) => {
            const entry = topic.tools[tool];
            return (
              <div key={id}>
                <p className="text-[var(--ink-primary)]">
                  <span className="text-[var(--ink-secondary)]">
                    {topic.label}:
                  </span>{" "}
                  <strong className="font-semibold">{entry.name}</strong>
                  {!entry.verified && (
                    <span className="ml-2 rounded-full bg-[var(--bg-amber-tint)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                      Menus vary by version
                    </span>
                  )}
                </p>
                <p className="text-[var(--ink-secondary)]">{entry.how}</p>
                <p className="text-[var(--ink-secondary)]">
                  {entry.caveat && (
                    <>
                      <strong className="font-semibold text-[var(--ink-primary)]">
                        Good to know:
                      </strong>{" "}
                      {entry.caveat}{" "}
                    </>
                  )}
                  {entry.sourceUrl && (
                    <a
                      href={entry.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-nowrap font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                    >
                      Official help ↗
                    </a>
                  )}
                </p>
              </div>
            );
          })}
          <p className="text-xs text-[var(--ink-muted)]">
            These tools change every few weeks. Checked{" "}
            {new Date(`${TOOL_MAP.checkedOn}T12:00:00`).toLocaleDateString(
              "en-US",
              { month: "long", year: "numeric" }
            )}
            . If a menu looks different, ask the tool itself where the feature
            is.
          </p>
        </div>
      )}
    </div>
  );
}
