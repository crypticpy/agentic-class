import { ChevronDown } from "lucide-react";
import {
  CHAT_VS_CODING_PROJECT,
  EXPLAINERS_CHECKED,
  NOTEBOOK_VS_PROJECT,
  type CompareRow,
  type ExplainerSource,
} from "@data/explainers";

const checkedLabel = new Date(`${EXPLAINERS_CHECKED}T12:00:00`).toLocaleDateString(
  "en-US",
  { month: "long", year: "numeric" }
);

function SourceLink({ source }: { source: ExplainerSource }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
    >
      {source.label} ↗
    </a>
  );
}

function Shell({
  title,
  defaultOpen,
  className = "",
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <details
      open={defaultOpen}
      className={`group overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${className}`}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-4 border-t border-[var(--border-subtle)] px-4 py-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
        {children}
      </div>
    </details>
  );
}

function CompareGrid({
  rows,
  leftLabel,
  leftTag,
  rightLabel,
  rightTag,
}: {
  rows: CompareRow[];
  leftLabel: string;
  leftTag: string;
  rightLabel: string;
  rightTag: string;
}) {
  const sides = [
    { label: leftLabel, tag: leftTag, key: "left" as const, tint: "var(--bg-sage-tint)" },
    { label: rightLabel, tag: rightTag, key: "right" as const, tint: "var(--bg-amber-tint)" },
  ];
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {sides.map((side) => (
        <div
          key={side.key}
          className="rounded-lg px-3.5 py-3"
          style={{ background: side.tint }}
        >
          <p className="font-semibold text-[var(--ink-primary)]">{side.label}</p>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
            {side.tag}
          </p>
          <dl className="mt-2 space-y-2">
            {rows.map((row) => (
              <div key={row.question}>
                <dt className="font-semibold text-[var(--ink-primary)]">
                  {row.question}
                </dt>
                <dd>{row[side.key]}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

function Sources({ sources }: { sources: ExplainerSource[] }) {
  return (
    <p className="text-xs text-[var(--ink-muted)]">
      Sources, checked {checkedLabel}:{" "}
      {sources.map((source, index) => (
        <span key={source.url}>
          {index > 0 && " · "}
          <SourceLink source={source} />
        </span>
      ))}
    </p>
  );
}

/** Plain-Language "notebook vs. project" explainer, collapsed by default. */
export function NotebookVsProject({
  defaultOpen,
  className,
}: {
  defaultOpen?: boolean;
  className?: string;
}) {
  const d = NOTEBOOK_VS_PROJECT;
  return (
    <Shell title={d.title} defaultOpen={defaultOpen} className={className}>
      <p>{d.intro}</p>
      <CompareGrid
        rows={d.rows}
        leftLabel={d.leftLabel}
        leftTag={d.leftTag}
        rightLabel={d.rightLabel}
        rightTag={d.rightTag}
      />
      <p className="text-[var(--ink-primary)]">
        <strong className="font-semibold">Rule of thumb:</strong> {d.ruleOfThumb}
      </p>
      <div>
        <p className="font-semibold text-[var(--ink-primary)]">
          How it looks on each tool
        </p>
        <ul className="mt-1 space-y-1.5">
          {d.platforms.map((p) => (
            <li key={p.name}>
              <strong className="font-semibold text-[var(--ink-primary)]">
                {p.name}:
              </strong>{" "}
              {p.note}
            </li>
          ))}
        </ul>
      </div>
      <p>{d.habit}</p>
      <Sources sources={d.sources} />
    </Shell>
  );
}

/** "Chat project vs. coding project" plus why the two are converging. */
export function ChatVsCodingProject({
  defaultOpen,
  className,
}: {
  defaultOpen?: boolean;
  className?: string;
}) {
  const d = CHAT_VS_CODING_PROJECT;
  return (
    <Shell title={d.title} defaultOpen={defaultOpen} className={className}>
      <p>{d.intro}</p>
      <CompareGrid
        rows={d.rows}
        leftLabel={d.leftLabel}
        leftTag={d.leftTag}
        rightLabel={d.rightLabel}
        rightTag={d.rightTag}
      />
      <div>
        <p className="font-semibold text-[var(--ink-primary)]">{d.blurTitle}</p>
        <p className="mt-1">{d.blurIntro}</p>
        <ul className="mt-2 space-y-2">
          {d.blurPoints.map((point) => (
            <li key={point.source.url + point.text.slice(0, 12)} className="flex gap-2">
              <span aria-hidden="true">•</span>
              <span>
                {point.text}{" "}
                <span className="text-xs">
                  <SourceLink source={point.source} />
                  {point.extraSource && (
                    <>
                      {" · "}
                      <SourceLink source={point.extraSource} />
                    </>
                  )}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg bg-[var(--bg-sage-tint)] px-3.5 py-3">
        <p className="font-semibold text-[var(--ink-primary)]">{d.meaningTitle}</p>
        <ul className="mt-1 space-y-1.5 text-[var(--ink-primary)]">
          {d.meaning.map((line) => (
            <li key={line} className="flex gap-2">
              <span aria-hidden="true">•</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
      <p>{d.caveat}</p>
      <Sources sources={d.sources} />
    </Shell>
  );
}
