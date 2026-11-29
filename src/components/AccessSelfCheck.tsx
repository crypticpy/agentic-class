"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
} from "lucide-react";
import { ACCESS_TIERS, SAFETY_ZONES } from "@data/portal-content";

export function AccessSelfCheck() {
  const [selectedId, setSelectedId] = useState<string>(ACCESS_TIERS[0].id);
  const activeTier =
    ACCESS_TIERS.find((t) => t.id === selectedId) ?? ACCESS_TIERS[0];

  return (
    <section
      id="start-here"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
            Section 1 · Start Here
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            Check what tools you have today
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">
            You don&apos;t need a premium license to build better projects. Pick
            whichever level matches your current work or home access—the same
            6-stage method works at every tier.
          </p>
        </div>

        {/* 4-Option Interactive Selector */}
        <div
          role="tablist"
          aria-label="AI access tier self-check"
          className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ACCESS_TIERS.map((tier) => {
            const isSelected = tier.id === selectedId;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(tier.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-[var(--accent-terracotta)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-terracotta)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                }`}
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                    isSelected
                      ? "bg-[var(--accent-terracotta)] text-white"
                      : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]"
                  }`}
                >
                  {tier.tierLabel}
                </span>
                <p className="mt-2.5 font-editorial text-base font-semibold leading-snug text-[var(--ink-primary)]">
                  {tier.title}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  {tier.examples}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Tier Detail Card */}
        <div className="editorial-card mt-5 p-6 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal)]">
                In plain English
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-[var(--ink-primary)]">
                {activeTier.title}
              </h3>
              <p className="mt-2 text-base text-[var(--ink-secondary)]">
                {activeTier.plainEnglish}
              </p>

              <ul className="mt-4 space-y-2.5">
                {activeTier.whatWorksHere.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/70 p-5 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  Recommended first step
                </p>
                <p className="mt-2 text-sm font-medium text-[var(--ink-primary)]">
                  {activeTier.recommendedStart}
                </p>
              </div>
              <a
                href={activeTier.ctaHref}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-teal)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-dark)]"
              >
                <span>{activeTier.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Nov 2026 Fair-Use Callout */}
        <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-[#e3cca1] bg-[var(--bg-amber-tint)] p-4 sm:p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-ochre)]" />
          <div className="text-sm leading-relaxed text-[var(--ink-primary)]">
            <strong className="font-semibold">
              Heads up on unlicensed Copilot Chat limits (Nov 2026):
            </strong>{" "}
            Unlicensed Microsoft 365 Copilot Chat includes daily fair-use limits
            on complex reasoning and file uploads. If responses pause or switch
            to a lighter mode late in the day,{" "}
            <span className="underline decoration-[#d49a4a] underline-offset-2">
              it&apos;s a normal daily limit—not an outage
            </span>
            . Keep your Project Brief saved locally in a document so you never
            lose progress if you switch sessions or continue tomorrow.
          </div>
        </div>

        {/* Compact Green / Yellow / Red Data Safety Card */}
        <div className="mt-8">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
              Work vs. Home Data Safety (Green / Yellow / Red)
            </h3>
            <span className="text-xs text-[var(--ink-muted)]">
              When in doubt, scrub names and IDs before pasting
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SAFETY_ZONES.map((zone) => {
              const styles =
                zone.level === "green"
                  ? {
                      bg: "bg-[var(--safety-green-bg)]",
                      ink: "text-[var(--safety-green-ink)]",
                      border: "border-[#c7dfc9]",
                      Icon: ShieldCheck,
                    }
                  : zone.level === "yellow"
                    ? {
                        bg: "bg-[var(--safety-yellow-bg)]",
                        ink: "text-[var(--safety-yellow-ink)]",
                        border: "border-[#ead4a6]",
                        Icon: ShieldQuestion,
                      }
                    : {
                        bg: "bg-[var(--safety-red-bg)]",
                        ink: "text-[var(--safety-red-ink)]",
                        border: "border-[#e8c3be]",
                        Icon: ShieldAlert,
                      };
              const Icon = styles.Icon;

              return (
                <div
                  key={zone.level}
                  className={`rounded-2xl border p-5 ${styles.bg} ${styles.border}`}
                >
                  <div className={`flex items-center gap-2 ${styles.ink}`}>
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="font-semibold text-sm">{zone.label}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--ink-secondary)]">
                    {zone.subtitle}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-[var(--ink-primary)]">
                    {zone.examples.map((ex) => (
                      <li key={ex} className="leading-relaxed">
                        • {ex}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 border-t border-black/10 pt-2.5 text-xs font-medium text-[var(--ink-primary)]">
                    {zone.rule}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
