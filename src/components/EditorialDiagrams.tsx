import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import { assetUrl } from "@/lib/assetUrl";

export interface EditorialFigureProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  caption?: ReactNode;
}

function DiagramHeader({
  eyebrow,
  title,
  subtitle,
  titleId,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  titleId: string;
}) {
  return (
    <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 px-4 py-3.5 sm:px-6 sm:py-4">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 rounded-full bg-[var(--accent-terracotta)]"
        />
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-terracotta-dark)]">
          {eyebrow}
        </p>
      </div>
      <h4
        id={titleId}
        className="mt-1 font-editorial text-lg font-semibold text-[var(--ink-primary)] sm:text-xl"
      >
        {title}
      </h4>
      <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
        {subtitle}
      </p>
    </div>
  );
}

function DiagramRule({ text }: { text: string }) {
  return (
    <div className="mt-4 rounded-r-xl border border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-teal)] bg-[var(--bg-surface)] px-3.5 py-2.5 sm:px-4">
      <p className="text-xs font-semibold leading-relaxed text-[var(--ink-primary)] sm:text-sm">
        <span className="mr-1.5 font-editorial italic text-[var(--accent-teal-dark)]">
          Rule of thumb:
        </span>
        {text}
      </p>
    </div>
  );
}

/** 1. Low-Risk, High-Value AI Wins (2x2 Matrix) */
function RiskValueMatrixDiagram() {
  const titleId = "diagram-risk-value-matrix";
  return (
    <div role="region" aria-labelledby={titleId}>
      <DiagramHeader
        titleId={titleId}
        eyebrow="Editorial Framework · Priority Matrix"
        title="Low-Risk, High-Value AI Wins"
        subtitle="Filter out high-risk work first, then focus on recurring tasks staff can verify quickly."
      />
      <div className="p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
          {/* Vertical Value Axis (desktop/tablet) */}
          <div
            aria-hidden="true"
            className="hidden sm:flex sm:w-8 sm:shrink-0 sm:flex-col sm:items-center sm:justify-between sm:py-3"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-teal-dark)] [writing-mode:vertical-rl] rotate-180">
              High Value
            </span>
            <svg
              viewBox="0 0 24 120"
              className="my-2 h-28 w-5 text-[var(--border-strong)]"
              fill="none"
            >
              <path
                d="M12 114V10M12 10L6 18M12 10L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] [writing-mode:vertical-rl] rotate-180">
              Lower Value
            </span>
          </div>

          {/* 2x2 Quadrant Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Q1: Top-Left (Low Risk, High Value) */}
              <div className="relative rounded-xl border-2 border-[var(--accent-teal)] bg-[var(--safety-green-bg)] p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    <span>Q1 · Start Here</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--safety-green-ink)]">
                    Low Risk · High Value
                  </span>
                </div>
                <p className="mt-2.5 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                  Safe daily busy-work relief
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                  Public or non-sensitive data with clear time savings that
                  staff can fact-check in a few minutes.
                </p>
                <p className="mt-2.5 border-t border-[var(--accent-teal)]/20 pt-2 text-[11px] font-medium text-[var(--safety-green-ink)]">
                  Examples: public notices, meeting summaries, first-draft SOPs
                </p>
              </div>

              {/* Q3: Top-Right (High Risk, High Value) */}
              <div className="rounded-xl border border-[var(--accent-ochre)]/60 bg-[var(--bg-amber-tint)] p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[var(--accent-ochre)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Q3 · IT &amp; Legal Review Gate
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--safety-yellow-ink)]">
                    High Risk · High Value
                  </span>
                </div>
                <p className="mt-2.5 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                  Escalate before building
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                  Sensitive data or people-impacting decisions. Keep out of DIY
                  pilots until IT, security, and legal approve.
                </p>
                <p className="mt-2.5 border-t border-[var(--accent-ochre)]/25 pt-2 text-[11px] font-medium text-[var(--safety-yellow-ink)]">
                  Examples: resident records, HR, benefits, enforcement
                </p>
              </div>

              {/* Q2: Bottom-Left (Low Risk, Lower Value) */}
              <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-primary)]">
                    Q2 · Quick Side Helpers
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--ink-muted)]">
                    Low Risk · Lower Value
                  </span>
                </div>
                <p className="mt-2.5 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                  Handy practice &amp; warm-ups
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                  Low-stakes personal helpers that build team comfort without
                  requiring formal rollout effort.
                </p>
                <p className="mt-2.5 border-t border-[var(--border-subtle)] pt-2 text-[11px] font-medium text-[var(--ink-muted)]">
                  Examples: brainstorming, table cleanup, workshop drills
                </p>
              </div>

              {/* Q4: Bottom-Right (High Risk, Low Value) */}
              <div className="rounded-xl border border-[var(--accent-terracotta)]/45 bg-[var(--safety-red-bg)] p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[var(--accent-terracotta)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Q4 · Skip For Now
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--safety-red-ink)]">
                    High Risk · Low Value
                  </span>
                </div>
                <p className="mt-2.5 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                  Stop early, not worth exposure
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                  High compliance or privacy exposure with little workflow
                  relief. Park immediately and move on.
                </p>
                <p className="mt-2.5 border-t border-[var(--accent-terracotta)]/20 pt-2 text-[11px] font-medium text-[var(--safety-red-ink)]">
                  Examples: novelty bots wired to sensitive internal files
                </p>
              </div>
            </div>

            {/* Horizontal Risk Axis */}
            <div
              aria-hidden="true"
              className="mt-3 flex items-center justify-between gap-3 px-1 pt-1"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--safety-green-ink)]">
                Low Risk
              </span>
              <svg
                viewBox="0 0 240 16"
                className="h-3.5 flex-1 text-[var(--border-strong)]"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8H234M234 8L226 3M234 8L226 13"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--safety-red-ink)]">
                High Risk (Hard Gate)
              </span>
            </div>
          </div>
        </div>

        <DiagramRule text="Start in the green sweet spot. Never automate decisions that impact people directly." />
      </div>
    </div>
  );
}

/** 2. Right-Sizing AI Licenses & Token Budgets (3-Step Ladder) */
function CostDecisionTreeDiagram() {
  const titleId = "diagram-cost-decision-tree";
  const steps = [
    {
      num: "Step 1",
      title: "Included Chat",
      badge: "$0 extra",
      audience: "Everyone on M365 or Workspace",
      summary:
        "Start all staff on workplace-included chat with existing login protection before buying add-on seats.",
      details: [
        "Fits 60% to 75% of everyday drafting and summary tasks",
        "Zero unused-license waste while teams learn core habits",
      ],
      cardClass:
        "border-[var(--accent-teal)]/50 bg-[var(--bg-sage-tint)]/75 md:mt-8",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      dotClass: "bg-[var(--accent-teal)]",
    },
    {
      num: "Step 2",
      title: "Paid Seats",
      badge: "90-day review",
      audience: "Daily heavy users",
      summary:
        "Assign paid workplace seats to frequent writers, analysts, and coordinators who use AI every workday.",
      details: [
        "Run a 90-day usage check on active days per month",
        "Reassign quiet licenses so budgets stay tied to real work",
      ],
      cardClass:
        "border-[var(--accent-ochre)]/55 bg-[var(--bg-amber-tint)]/80 md:mt-4",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      dotClass: "bg-[var(--accent-ochre)]",
    },
    {
      num: "Step 3",
      title: "Metered Credits & Agents",
      badge: "Hard spend caps",
      audience: "Proven high-volume workflows only",
      summary:
        "Reserve usage-billed agents and API credits for tested team workflows with clear monthly limits.",
      details: [
        "Require hard monthly spend caps and 50% / 80% / 100% alerts",
        "Route routine steps to smaller models to prevent retry spikes",
      ],
      cardClass:
        "border-[var(--accent-terracotta)]/55 bg-[var(--bg-warm-tint)] md:mt-0",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
      dotClass: "bg-[var(--accent-terracotta)]",
    },
  ];

  return (
    <div role="region" aria-labelledby={titleId}>
      <DiagramHeader
        titleId={titleId}
        eyebrow="Editorial Framework · 3-Step Budget Ladder"
        title="Right-Sizing AI Licenses & Token Budgets"
        subtitle="Move up one billing tier only when steady workflow demand proves the return."
      />
      <div className="p-4 sm:p-6">
        <ol className="grid grid-cols-1 gap-3 md:grid-cols-3 md:items-end">
          {steps.map((step, idx) => (
            <li key={step.num} className="relative flex flex-col">
              <div
                className={`flex h-full flex-col rounded-xl border p-4 ${step.cardClass}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                    {step.num}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${step.badgeClass}`}
                  >
                    {step.badge}
                  </span>
                </div>
                <p className="mt-2 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                  {step.title}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                  {step.audience}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                  {step.summary}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                  {step.details.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${step.dotClass}`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {idx < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex justify-center py-1 text-[var(--border-strong)] md:hidden"
                >
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none">
                    <path
                      d="M10 3v14m0 0-4-4m4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* Desktop Progression Rail */}
        <div
          aria-hidden="true"
          className="mt-3 hidden items-center justify-between gap-2 px-2 text-[11px] font-semibold text-[var(--ink-muted)] md:flex"
        >
          <span className="text-[var(--accent-teal-dark)]">
            Broad, low-cost foundation
          </span>
          <svg
            viewBox="0 0 320 16"
            className="h-3.5 flex-1 text-[var(--border-strong)]"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M2 8H314M314 8L306 3M314 8L306 13"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[var(--accent-terracotta-dark)]">
            Targeted, metered spend with hard caps
          </span>
        </div>

        <DiagramRule text="Start everyone on $0 included chat, review paid seats every 90 days, and cap every metered agent." />
      </div>
    </div>
  );
}

/** 3. Three Governance Lanes (3 Columns) */
function GovernanceLanesDiagram() {
  const titleId = "diagram-governance-lanes";
  const lanes = [
    {
      num: "Lane 1",
      title: "Everyday Safe",
      pathTag: "Fast team self-service",
      data: "Public or synthetic data",
      tools: "Approved chat & checklists",
      review: "Fast team self-service with human review",
      headerBg: "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]",
      borderClass: "border-[var(--accent-teal)]/50",
      pillClass: "bg-[var(--accent-teal)] text-white",
    },
    {
      num: "Lane 2",
      title: "Embedded Vendor",
      pathTag: "Quick IT & legal review",
      data: "Internal non-sensitive data",
      tools: "Existing SaaS AI toggles",
      review: "Quick IT & legal review before turning features on",
      headerBg: "bg-[var(--bg-amber-tint)] text-[var(--safety-yellow-ink)]",
      borderClass: "border-[var(--accent-ochre)]/55",
      pillClass: "bg-[var(--accent-ochre)] text-white",
    },
    {
      num: "Lane 3",
      title: "Connected & Shared",
      pathTag: "Full IT gate & off-switch",
      data: "Live systems or shared records",
      tools: "Live connectors & agents for shared team or public tools",
      review: "Full IT gate, audit logging, and emergency off-switch",
      headerBg: "bg-[var(--safety-red-bg)] text-[var(--safety-red-ink)]",
      borderClass: "border-[var(--accent-terracotta)]/50",
      pillClass: "bg-[var(--accent-terracotta)] text-white",
    },
  ];

  return (
    <div role="region" aria-labelledby={titleId}>
      <DiagramHeader
        titleId={titleId}
        eyebrow="Editorial Framework · Visible Safe Paths"
        title="Three Governance Lanes"
        subtitle="Match approval speed to actual risk so staff use supported work tools instead of hidden personal accounts."
      />
      <div className="p-4 sm:p-6">
        {/* Top Risk-to-Review Bar */}
        <div
          aria-hidden="true"
          className="mb-3.5 hidden items-center gap-3 px-1 text-[11px] font-semibold md:flex"
        >
          <span className="text-[var(--safety-green-ink)]">
            Lower risk · Faster path
          </span>
          <svg
            viewBox="0 0 360 14"
            className="h-3 flex-1"
            fill="none"
            preserveAspectRatio="none"
          >
            <line
              x1="2"
              y1="7"
              x2="352"
              y2="7"
              stroke="var(--border-strong)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <path
              d="M346 2.5L355 7L346 11.5"
              stroke="var(--accent-terracotta)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[var(--safety-red-ink)]">
            Higher risk · Deeper IT gate
          </span>
        </div>

        <ol className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {lanes.map((lane) => (
            <li
              key={lane.num}
              className={`flex flex-col overflow-hidden rounded-xl border bg-[var(--bg-surface)] ${lane.borderClass}`}
            >
              <div className={`px-4 py-3 ${lane.headerBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest">
                    {lane.num}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${lane.pillClass}`}
                  >
                    {lane.pathTag}
                  </span>
                </div>
                <p className="mt-1 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                  {lane.title}
                </p>
              </div>
              <dl className="flex flex-1 flex-col divide-y divide-[var(--border-subtle)] px-4 py-1 text-xs sm:text-[13px]">
                <div className="py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    Data allowed
                  </dt>
                  <dd className="mt-0.5 font-medium text-[var(--ink-primary)]">
                    {lane.data}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    Tools covered
                  </dt>
                  <dd className="mt-0.5 text-[var(--ink-secondary)]">
                    {lane.tools}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    Approval path
                  </dt>
                  <dd className="mt-0.5 text-[var(--ink-secondary)]">
                    {lane.review}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>

        <DiagramRule text="Clear governance lanes beat blanket bans by showing staff exactly where safe work belongs." />
      </div>
    </div>
  );
}

/** 4. Two-Level AI Maintenance (2 Connected Panels) */
function OngoingMaintenanceDiagram() {
  const titleId = "diagram-ongoing-maintenance";
  const teamItems = [
    "Named owner & backup for every active shared tool",
    "Quarterly accuracy check with 5 to 10 real questions",
    "Refresh changed policies, fees, and reference files",
    "Retire unused helpers before answers drift",
  ];
  const itItems = [
    "Shared tool registry for visibility without bottlenecks",
    "Reuse wins across teams so departments stop duplicating bots",
    "Track model & API updates plus retirement notices",
    "Annual cleanup sweep to renew, merge, or archive",
  ];

  return (
    <div role="region" aria-labelledby={titleId}>
      <DiagramHeader
        titleId={titleId}
        eyebrow="Editorial Framework · Federated Upkeep"
        title="Two-Level AI Maintenance"
        subtitle="Split Day 2 upkeep between local tool owners and Central IT through one lightweight registry."
      />
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
          {/* Left Panel: Team & Department Level */}
          <div className="rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--bg-sage-tint)]/65 p-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--accent-teal-dark)]">
              Level 1 · Local Ownership
            </p>
            <p className="mt-1 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
              Team &amp; Department Level
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              Keeps everyday answers accurate and grounded in current policies.
            </p>
            <ul className="mt-3 space-y-2 border-t border-[var(--accent-teal)]/20 pt-3 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]">
              {teamItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent-teal)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Connector: Shared Registry */}
          <div className="flex flex-col items-center justify-center py-1 md:w-36 md:py-0">
            {/* Mobile vertical arrow top */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 22"
              className="h-5 w-5 text-[var(--accent-ochre)] md:hidden"
              fill="none"
            >
              <path
                d="M12 2v18M12 2L8 6M12 2l4 4M12 20l-4-4m4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="flex items-center gap-1.5">
              {/* Desktop left bidirectional arrow */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 16"
                className="hidden h-4 w-6 shrink-0 text-[var(--accent-teal)] md:block"
                fill="none"
              >
                <path
                  d="M2 8h24M2 8l5-4M2 8l5 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="rounded-2xl border-2 border-[var(--accent-ochre)]/65 bg-[var(--bg-amber-tint)] px-3.5 py-2.5 text-center shadow-xs">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--safety-yellow-ink)]">
                  Connected By
                </p>
                <p className="mt-0.5 font-editorial text-sm font-semibold text-[var(--ink-primary)]">
                  Shared Registry
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-secondary)]">
                  Lightweight catalog &amp; shared wins library
                </p>
              </div>

              {/* Desktop right bidirectional arrow */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 16"
                className="hidden h-4 w-6 shrink-0 text-[var(--accent-terracotta)] md:block"
                fill="none"
              >
                <path
                  d="M2 8h24M26 8l-5-4m5 4-5 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Mobile vertical arrow bottom */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 22"
              className="h-5 w-5 text-[var(--accent-ochre)] md:hidden"
              fill="none"
            >
              <path
                d="M12 2v18M12 2L8 6M12 2l4 4M12 20l-4-4m4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Right Panel: Enterprise & Central IT */}
          <div className="rounded-xl border border-[var(--accent-terracotta)]/45 bg-[var(--bg-warm-tint)]/80 p-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--accent-terracotta-dark)]">
              Level 2 · Shared Rails
            </p>
            <p className="mt-1 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
              Enterprise &amp; Central IT
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              Prevents tool sprawl, orphaned bots, and silent model changes.
            </p>
            <ul className="mt-3 space-y-2 border-t border-[var(--accent-terracotta)]/20 pt-3 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]">
              {itItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent-terracotta)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DiagramRule text="Treat Day 2 upkeep as regular work: protect 1 to 2 hours a month per active shared tool." />
      </div>
    </div>
  );
}

/** 5. The Solo Agile AI Loop (5 Numbered Steps) */
function SoloAgileLoopDiagram() {
  const titleId = "diagram-solo-agile-loop";
  const steps = [
    {
      num: "1",
      title: "Spec One Slice",
      text: "Plain requirements & pass rules",
      accentClass: "bg-[var(--accent-teal)] text-white",
      cardClass: "border-[var(--accent-teal)]/45 bg-[var(--bg-sage-tint)]/55",
    },
    {
      num: "2",
      title: "Build Small",
      text: "Agent builds one focused change",
      accentClass: "bg-[var(--accent-teal-dark)] text-white",
      cardClass: "border-[var(--border-strong)] bg-[var(--bg-surface)]",
    },
    {
      num: "3",
      title: "Test & Validate",
      text: "Run known answers & edge cases",
      accentClass: "bg-[var(--accent-ochre)] text-white",
      cardClass: "border-[var(--accent-ochre)]/50 bg-[var(--bg-amber-tint)]/75",
    },
    {
      num: "4",
      title: "Release & Log",
      text: "Save version & short changelog",
      accentClass: "bg-[var(--accent-terracotta)] text-white",
      cardClass: "border-[var(--border-strong)] bg-[var(--bg-surface)]",
    },
    {
      num: "5",
      title: "Measure Next",
      text: "Use real data & user feedback",
      accentClass: "bg-[var(--accent-terracotta-dark)] text-white",
      cardClass:
        "border-[var(--accent-terracotta)]/45 bg-[var(--bg-warm-tint)]/80",
    },
  ];

  return (
    <div role="region" aria-labelledby={titleId}>
      <DiagramHeader
        titleId={titleId}
        eyebrow="Editorial Framework · 5-Step Product Loop"
        title="The Solo Agile AI Loop"
        subtitle="One owner directing focused, verifiable AI build cycles from a clear slice to real user feedback."
      />
      <div className="p-4 sm:p-6">
        <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, idx) => (
            <li key={step.num} className="relative flex flex-col">
              <div
                className={`flex h-full flex-col rounded-xl border p-3.5 ${step.cardClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${step.accentClass}`}
                  >
                    {step.num}
                  </span>
                  {idx < steps.length - 1 && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 12"
                      className="hidden h-3 w-5 text-[var(--border-strong)] lg:block"
                      fill="none"
                    >
                      <path
                        d="M1 6h16m0 0-4-4m4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <p className="mt-2.5 font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                  {step.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Continuous Return-Loop Rail */}
        <div
          aria-hidden="true"
          className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/75 px-3 py-2"
        >
          <svg
            viewBox="0 0 28 16"
            className="h-4 w-7 shrink-0 text-[var(--accent-teal)]"
            fill="none"
          >
            <path
              d="M26 12H8a4 4 0 0 1-4-4V4m0 0L1 7m3-3 3 3"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[11px] font-semibold text-[var(--ink-secondary)]">
            Step 5 feeds directly back into Step 1 for the next focused sprint
          </span>
        </div>

        <DiagramRule text="Let real data and stakeholder feedback pick the next sprint, not shiny ideas." />
      </div>
    </div>
  );
}

const STRUCTURED_DIAGRAMS: Record<string, ComponentType> = {
  "/images/lead-risk-value-quadrant.webp": RiskValueMatrixDiagram,
  "/images/lead-cost-decision-tree.webp": CostDecisionTreeDiagram,
  "/images/lead-governance-lanes.webp": GovernanceLanesDiagram,
  "/images/lead-ongoing-maintenance.webp": OngoingMaintenanceDiagram,
  "/images/solo-agile-product-loop.webp": SoloAgileLoopDiagram,
};

export const VISUAL_TEXT_SUMMARIES: Record<string, string[]> = {
  "/images/four-stage-journey.webp": [
    "Stage 1 (Learn AI Basics Safely): Build core habits in any chat or notebook tool using Project Folders, grounded citations, verified numbers, and reusable checklists.",
    "Stage 2 (Put AI to Work & Build a Starter App): Apply multi-step workflows, critic passes, and scoped 3-screen prototypes to real recurring office work.",
    "Stage 3 (Folder-Based AI Tools): Work directly inside local project folders with coding and cowork agents, using Save Points and clean file boundaries.",
    "Stage 4 (Lead & Govern AI): Guide team rollouts with low-risk quick wins, right-sized seat budgets, clear governance lanes, and ongoing upkeep.",
  ],
  "/images/playbook-journey.webp": [
    "Stage 0 (Set Up Your Project Folder): Save a 1-page Project Brief and organize official sources before asking AI to draft anything.",
    "Stages 1 and 2 (Grounded Research & Brainstorming): Lock AI to trusted source documents with citations, then explore 2 to 3 framing angles.",
    "Stages 3 and 4 (Plan-Before-Build & AI Council): Approve a numbered blueprint first and stress-test drafts with four reviewer roles while you keep the final call.",
    "Stages 5 and 6 (Verified Deliverable & Saved Checklist): Fact-check numbers and citations by hand, then package winning steps into a reusable SKILL.md checklist.",
  ],
  "/images/building-blocks-visual.webp": [
    "Skill (Saved Checklist): A plain-text set of repeatable instructions you can read line by line and reuse across tools.",
    "Connector (App Keycard): Scoped, IT-approved access that lets an AI tool read or act in another workplace app.",
    "MCP (Universal Plug): The open standard interface behind modern Connectors so AI hosts talk to external tools consistently.",
    "Orchestrator + Human Review: A project-manager setup that coordinates multi-step work while keeping a person in charge of approvals and final checks.",
  ],
  "/images/app-safety-gear.webp": [
    "Git (Save Points & Undo): Named snapshots of your working files so you can rewind in seconds if an AI edit breaks a screen.",
    "Virtual Environment (Separate Toolboxes): Keeps each project's add-ons in its own isolated box so one experiment never breaks another.",
    "Sandbox (Safe Practice Space): A fenced workspace running strictly on synthetic Green sample data with zero live workplace records or secrets.",
  ],
  "/images/guide-leading-governance.webp": [
    "Prioritize low-risk, high-value wins: Start with recurring public or non-sensitive tasks that staff can verify in minutes.",
    "Right-size licenses and budgets: Begin on workplace-included chat, review paid seats every 90 days, and set hard monthly caps on metered agents.",
    "Publish three visible governance lanes: Match approval speed to actual data and system risk so staff use supported paths instead of shadow accounts.",
    "Share Day 2 maintenance: Pair named department tool owners with a lightweight Central IT registry so active helpers stay accurate.",
  ],
  "/images/who-decides-diagram.webp": [
    "1. One-Time Chat Prompt: You decide on the spot for a quick, one-off request.",
    "2. Saved Checklist (Workflow): You write the fixed steps once, and AI follows the exact same routine every week or month.",
    "3. Multi-Step Agent: You set the goal and guardrails, and AI chooses its own steps and tools when the path cannot be planned ahead.",
    "Takeaway: Most recurring office routines belong in the middle option (Saved Checklist) because you already know the steps.",
  ],
  "/images/project-folder-anatomy.webp": [
    "Project_Brief (Top level): A 1-page anchor stating the bottom-line goal, audience, deadline, and what is out of scope.",
    "01_Sources: Official policy PDFs and clean, non-sensitive sample spreadsheets kept untouched.",
    "02_Research_and_Notes: Verified summaries, section citations, and Restart Notes saved outside scrolling chat.",
    "03_Drafts_and_Critique: Working outlines, editable page drafts, and 4-Role AI Council review decisions.",
    "04_Final_Deliverable: The human-checked final document alongside any reusable SKILL.md checklist.",
  ],
  "/images/grounded-vs-open-chat.webp": [
    "Open Chat: Pulls from general internet memory and can blend your local rules with plausible-sounding guesses.",
    "Grounded Notebook: Answers strictly from the specific PDFs or notes you uploaded and attaches clickable [1] and [2] source citations.",
    "Honest boundaries: When a detail is not in your uploaded files, a grounded setup states that it is not found instead of inventing an answer.",
    "Verification habit: Always click 2 to 3 citation markers yourself and ask one 'missing-fact' test question before relying on policy answers.",
  ],
  "/images/five-csv-traps.webp": [
    "1. Mixed date formats: Inconsistent month labels (such as '2026-07' mixed with 'Aug 2026') can scramble monthly groupings.",
    "2. Duplicate rows: Identical entries (such as a September program row listed twice) quietly inflate automated totals.",
    "3. Blank cells: Missing revenue or attendance cells may be skipped, treated as zero, or guessed unless flagged first.",
    "4. Numbers stored as text: Quoted figures like '\"2,072\"' can be ignored by spreadsheet =SUM() formulas.",
    "5. Missing months: Omitted program rows need a human check rather than invented numbers, paired with one manual grand-total check in Excel.",
  ],
  "/images/ai-council-roles.webp": [
    "Strategy Lead: Tests whether the bottom-line goal, scope, and executive takeaway are clear.",
    "Design & Clarity Critic: Flags dense paragraphs, visual clutter, and confusing hierarchy.",
    "Skeptic & Evidence Checker: Hunts for unsupported claims, missing citations, privacy risks, and edge cases.",
    "End-User Advocate: Checks whether busy frontline staff or residents can understand and act on the draft immediately.",
    "You in the Decision Chair: Require at least 2 concrete objections per reviewer, then choose which fixes to accept or reject and why.",
  ],
  "/images/where-app-data-lives.webp": [
    "1. This Browser Only (Local Storage): Saves practice entries on one device with zero account setup, ideal for solo Green-data prototypes.",
    "2. Shared Microsoft List or Google Sheet: Gives a small team one shared table inside tools your workplace IT already supports.",
    "3. Shared Database (such as Supabase): Powers larger multi-user apps, and requires sign-ins, Row-Level Security rules, and IT review.",
    "Rule of thumb: Pick the simplest storage that matches who needs access, and consult IT before storing any real workplace records.",
  ],
};

export function EditorialFigure({
  src,
  alt,
  width = 1376,
  height = 768,
  className = "",
  caption,
}: EditorialFigureProps) {
  const DiagramComponent = STRUCTURED_DIAGRAMS[src];

  if (DiagramComponent) {
    return (
      <figure
        className={`overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-xs ${className}`.trim()}
      >
        <DiagramComponent />
        <figcaption className="sr-only">{alt}</figcaption>
        <details className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-4 py-2 print:hidden">
          <summary className="cursor-pointer rounded-md px-1.5 py-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]">
            View illustrated image version
          </summary>
          <div className="pb-2 pt-2.5">
            <Image
              src={assetUrl(src)}
              alt={alt}
              width={width}
              height={height}
              className="h-auto w-full rounded-xl border border-[var(--border-subtle)]"
            />
          </div>
        </details>
      </figure>
    );
  }

  const bulletSummary = VISUAL_TEXT_SUMMARIES[src];

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 ${className}`.trim()}
    >
      <Image
        src={assetUrl(src)}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full rounded-xl"
      />
      {caption && (
        <figcaption className="px-2 pt-2 text-xs text-[var(--ink-muted)]">
          {caption}
        </figcaption>
      )}
      <details className="mt-2 px-2 pb-1">
        <summary className="cursor-pointer rounded-md px-1.5 py-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]">
          Plain-language text version (screen-reader &amp; translation friendly)
        </summary>
        {bulletSummary ? (
          <ul className="mt-1.5 list-disc space-y-1 border-t border-[var(--border-subtle)] pt-2 pl-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {bulletSummary.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-1.5 border-t border-[var(--border-subtle)] pt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {alt}
          </p>
        )}
      </details>
    </figure>
  );
}
