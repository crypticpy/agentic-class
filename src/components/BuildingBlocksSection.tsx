"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Layers,
  Shield,
} from "lucide-react";
import {
  BUILDING_BLOCKS,
  FLOW_STEPS,
  TRUST_LADDER,
} from "@data/portal-content";
import { ConnectorMatrix } from "./ConnectorMatrix";
import { assetUrl } from "@/lib/assetUrl";

interface BuildingBlocksSectionProps {
  onOpenTranslator: (term?: string) => void;
  embeddedInCourse?: boolean;
}

export function BuildingBlocksSection({
  onOpenTranslator,
  embeddedInCourse = false,
}: BuildingBlocksSectionProps) {
  const [showTechDeepDive, setShowTechDeepDive] = useState(false);

  return (
    <section
      id="building-blocks"
      className={
        embeddedInCourse
          ? "py-2"
          : "border-t border-[var(--border-subtle)] py-14 sm:py-18"
      }
    >
      <div className={embeddedInCourse ? "" : "mx-auto max-w-6xl px-4 sm:px-6"}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
              {embeddedInCourse
                ? "Part 3 · Screen 3.1 · Mental Models & Trust"
                : "Mental Models · Modern Building Blocks"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              Beginner&apos;s Guide to Modern Building Blocks
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              AI tools use six terms you will hear often: <em>Prompt</em>,{" "}
              <em>Skill</em>, <em>Connector</em>, <em>MCP</em>, <em>Plugin</em>,
              and <em>Orchestrator</em>. Each one maps to something familiar:
              checklists, keycards, plugs, and a human reviewer.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTranslator()}
            className="text-sm font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
          >
            Open full Buzzword Translator →
          </button>
        </div>

        {/* Warm Editorial Building Blocks Visual */}
        <figure className="mt-7 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 shadow-sm">
          <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
            <Image
              src={assetUrl("/images/building-blocks-visual.webp")}
              alt="Warm editorial illustration of a wooden clipboard checklist, brass app keycard, modular plug connector, and desk organizer tray reviewed by human hands."
              fill
              className="object-cover"
            />
          </div>
          <figcaption className="grid grid-cols-2 gap-2 px-3 py-2.5 text-center text-xs font-medium text-[var(--ink-secondary)] sm:grid-cols-4">
            <span>Skill = Saved Checklist</span>
            <span>Connector = App Keycard</span>
            <span>MCP = Universal Plug</span>
            <span>Orchestrator + Human Review</span>
          </figcaption>
        </figure>

        {/* 1-Line Execution Flow */}
        <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
            How they fit together in one line
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {FLOW_STEPS.map((step, idx) => (
              <div key={step.label} className="flex items-center gap-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2">
                  <span className="block text-xs font-semibold text-[var(--ink-primary)]">
                    {step.label}
                  </span>
                  <span className="block text-xs text-[var(--ink-muted)]">
                    {step.sub}
                  </span>
                </div>
                {idx < FLOW_STEPS.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent-terracotta)]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Scannable Comparison Matrix — Table on Desktop, Cards (with Trust Level!) on Mobile */}
        <div className="mt-7 hidden overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 text-xs uppercase tracking-wide text-[var(--ink-secondary)]">
                <th className="px-5 py-3.5 font-semibold">Building Block</th>
                <th className="px-5 py-3.5 font-semibold">Plain Language</th>
                <th className="px-5 py-3.5 font-semibold">What It Does</th>
                <th className="px-5 py-3.5 font-semibold">Best Used When</th>
                <th className="px-5 py-3.5 font-semibold">Trust Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {BUILDING_BLOCKS.map((row) => (
                <tr key={row.term} className="align-top">
                  <td className="px-5 py-4 font-semibold text-[var(--ink-primary)]">
                    {row.term}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-block rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                      {row.plainName}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[var(--ink-secondary)]">
                    {row.whatItDoes}
                  </td>
                  <td className="px-5 py-4 text-[var(--ink-secondary)]">
                    {row.bestWhen}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        row.trustLevel === "Low Risk"
                          ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                          : row.trustLevel === "Medium Risk"
                            ? "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]"
                            : "bg-[var(--safety-red-bg)] text-[var(--safety-red-ink)]"
                      }`}
                    >
                      {row.trustLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Stack (includes Trust Level badge!) */}
        <div className="mt-6 grid gap-3 md:hidden">
          {BUILDING_BLOCKS.map((row) => (
            <div key={row.term} className="editorial-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {row.term}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                    = {row.plainName}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      row.trustLevel === "Low Risk"
                        ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                        : row.trustLevel === "Medium Risk"
                          ? "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]"
                          : "bg-[var(--safety-red-bg)] text-[var(--safety-red-ink)]"
                    }`}
                  >
                    {row.trustLevel}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                {row.whatItDoes}
              </p>
              <p className="mt-2 text-xs text-[var(--ink-muted)]">
                <strong className="text-[var(--ink-secondary)]">Best for:</strong>{" "}
                {row.bestWhen}
              </p>
            </div>
          ))}
        </div>

        {/* Mini Trust Ladder */}
        <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-[var(--accent-teal)]" />
            <div>
              <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
                The Mini Trust Ladder
              </h3>
              <p className="text-xs text-[var(--ink-muted)]">
                Why plain-text Skills are far easier to inspect and trust than
                live Connectors or Plugins
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {TRUST_LADDER.map((item) => (
              <div
                key={item.rung}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--ink-primary)]">
                    {item.rung}
                  </span>
                  <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Connector Availability Matrix (Progressive Disclosure) */}
        <ConnectorMatrix />

        {/* Collapsible Technical Deep Dive (Progressive Disclosure) */}
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setShowTechDeepDive((prev) => !prev)}
            aria-expanded={showTechDeepDive}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 px-5 py-3.5 text-left text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-warm-tint)]"
          >
            <span className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[var(--accent-teal)]" />
              <span>
                Optional closer look: Inside a SKILL.md file, how MCP works, and
                when one chat is enough
              </span>
            </span>
            {showTechDeepDive ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
            )}
          </button>

          {showTechDeepDive && (
            <div className="mt-3 grid gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm leading-relaxed text-[var(--ink-secondary)] md:grid-cols-3">
              <div>
                <h4 className="font-semibold text-[var(--ink-primary)]">
                  Open SKILL.md Anatomy
                </h4>
                <p className="mt-1.5 text-xs">
                  Each skill lives in its own folder matching its lowercase{" "}
                  <code className="font-mono text-xs">name</code>, begins
                  with short YAML metadata (so Claude Cowork, Copilot, Codex,
                  and Antigravity know when to load it), and keeps plain
                  Markdown instructions under 500 lines.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[var(--ink-primary)]">
                  MCP Under the Hood
                </h4>
                <p className="mt-1.5 text-xs">
                  Model Context Protocol lets an AI host talk to external tools
                  through a standard interface, much like a USB-C plug. You
                  rarely configure MCP yourself; IT admins expose approved MCP
                  servers with scoped permissions.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[var(--ink-primary)]">
                  When One Chat Is Better Than Multiple Agents
                </h4>
                <p className="mt-1.5 text-xs">
                  Both Anthropic and Microsoft advise starting simple: a single
                  chat paired with a clear Skill handles most everyday office
                  projects faster and more reliably than a complex multi-agent
                  setup. Add helper sub-agents only when a task genuinely splits
                  into independent parallel pieces.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
