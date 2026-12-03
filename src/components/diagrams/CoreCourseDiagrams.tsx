import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  FolderOpen,
  History,
  KeyRound,
  MessageSquare,
  Package,
  Plug,
  SearchCheck,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { DiagramTitleBar } from "./WorkflowDiagrams";

/** Inline text-free micro-SVGs for App Safety Guardrails */
function GuardrailVisualSvg({ kind }: { kind: "git" | "venv" | "sandbox" }) {
  if (kind === "git") {
    // Timeline with 3 save points and a curved rewind arrow back to save point 2
    return (
      <svg
        viewBox="0 0 96 32"
        className="h-7 w-24 text-[var(--accent-teal)]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 22H84"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.35"
        />
        <circle cx="18" cy="22" r="4" fill="currentColor" opacity="0.55" />
        <circle cx="48" cy="22" r="4.5" fill="currentColor" />
        <circle
          cx="78"
          cy="22"
          r="4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeDasharray="2 2"
        />
        <path
          d="M76 14C71 6 55 6 50 13"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M49 8.5L49.5 13.5L54.5 13"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "venv") {
    // Two separate isolated boxes divided by a dashed boundary
    return (
      <svg
        viewBox="0 0 96 32"
        className="h-7 w-24 text-[var(--accent-ochre)]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="5"
          width="34"
          height="22"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="var(--bg-surface)"
        />
        <circle cx="17" cy="16" r="3" fill="currentColor" opacity="0.75" />
        <rect
          x="24"
          y="13"
          width="10"
          height="6"
          rx="1.5"
          fill="currentColor"
          opacity="0.45"
        />
        <path
          d="M48 4V28"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="3 3"
          opacity="0.65"
        />
        <rect
          x="56"
          y="5"
          width="34"
          height="22"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="var(--bg-surface)"
        />
        <rect
          x="63"
          y="13"
          width="10"
          height="6"
          rx="1.5"
          fill="currentColor"
          opacity="0.75"
        />
        <circle cx="80" cy="16" r="3" fill="currentColor" opacity="0.45" />
      </svg>
    );
  }
  // Fenced practice box holding sample rows safely inside
  return (
    <svg
      viewBox="0 0 96 32"
      className="h-7 w-24 text-[var(--safety-green-ink)]"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="8"
        y="4"
        width="80"
        height="24"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeDasharray="4 3"
        fill="var(--bg-surface)"
      />
      <rect
        x="18"
        y="10"
        width="26"
        height="3.5"
        rx="1.75"
        fill="currentColor"
        opacity="0.4"
      />
      <rect
        x="18"
        y="18"
        width="34"
        height="3.5"
        rx="1.75"
        fill="currentColor"
        opacity="0.25"
      />
      <circle cx="72" cy="16" r="6" fill="var(--accent-teal)" opacity="0.18" />
      <path
        d="M69 16L71.2 18.2L75.5 13.8"
        stroke="var(--accent-teal)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 1. Your 4-Stage AI Roadmap (/images/four-stage-journey.webp) */
export function FourStageJourneyDiagram() {
  const stages = [
    {
      num: "1",
      title: "Core Course",
      summary: "Safe daily habits",
      done: true,
      cardClass:
        "border-[var(--accent-teal)]/55 bg-[var(--safety-green-bg)]/85",
      badgeClass: "bg-[var(--accent-teal)] text-white",
    },
    {
      num: "2",
      title: "Workflows & Apps",
      summary: "Repeatable desk projects",
      done: false,
      cardClass: "border-[var(--accent-teal)]/30 bg-[var(--bg-sage-tint)]/60",
      badgeClass: "bg-[var(--accent-teal-dark)] text-white",
    },
    {
      num: "3",
      title: "Folder Tools",
      summary: "Agents in local files",
      done: false,
      cardClass:
        "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/75",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
    },
    {
      num: "4",
      title: "Lead & Govern",
      summary: "Safe team rollouts",
      done: false,
      cardClass:
        "border-[var(--accent-terracotta)]/40 bg-[var(--bg-warm-tint)]/80",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
    },
  ];

  return (
    <div role="region" aria-label="Your 4-Stage AI Roadmap">
      <DiagramTitleBar title="Your 4-Stage AI Roadmap" />
      <div className="p-4 sm:p-5">
        <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-row lg:items-stretch lg:gap-1.5">
          {stages.map((stage, idx) => (
            <li
              key={stage.num}
              className="flex flex-col lg:flex-1 lg:flex-row lg:items-center lg:gap-1.5"
            >
              <div
                className={`flex h-full flex-1 flex-col justify-between gap-2 rounded-xl border px-3.5 py-3 ${stage.cardClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${stage.badgeClass}`}
                  >
                    {stage.num}
                  </span>
                  {stage.done && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--safety-green-ink)]">
                      <CheckCircle2
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 text-[var(--accent-teal)]"
                      />
                      <span>Done</span>
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-editorial text-sm font-semibold leading-snug text-[var(--ink-primary)] sm:text-[15px]">
                    {stage.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                    {stage.summary}
                  </p>
                </div>
              </div>
              {idx < stages.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-3.5 w-3.5 shrink-0 text-[var(--border-strong)] lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 2. The AI Project Rhythm (/images/playbook-journey.webp) */
export function PlaybookJourneyDiagram() {
  const stops = [
    {
      num: "0",
      label: "Folder Setup",
      Icon: FolderOpen,
      spanClass: "col-span-2 sm:col-span-3",
      cardClass:
        "border-[var(--accent-terracotta)]/40 bg-[var(--bg-warm-tint)]/80",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
      iconClass: "text-[var(--accent-terracotta)]",
      hasNextArrow: true,
    },
    {
      num: "1",
      label: "Frame Options",
      Icon: MessageSquare,
      spanClass: "col-span-1 sm:col-span-3",
      cardClass: "border-[var(--border-subtle)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      iconClass: "text-[var(--accent-teal)]",
      hasNextArrow: true,
    },
    {
      num: "2",
      label: "Audit Sources",
      Icon: SearchCheck,
      spanClass: "col-span-1 sm:col-span-3",
      cardClass: "border-[var(--border-subtle)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      iconClass: "text-[var(--accent-teal)]",
      hasNextArrow: true,
    },
    {
      num: "3",
      label: "Cite Facts",
      Icon: BookOpenCheck,
      spanClass: "col-span-1 sm:col-span-3",
      cardClass: "border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/75",
      badgeClass: "bg-[var(--accent-teal-dark)] text-white",
      iconClass: "text-[var(--accent-teal-dark)]",
      hasNextArrow: false,
    },
    {
      num: "4",
      label: "Critic Pass",
      Icon: Users,
      spanClass: "col-span-1 sm:col-span-4",
      cardClass:
        "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/75",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      iconClass: "text-[var(--accent-ochre)]",
      hasNextArrow: true,
    },
    {
      num: "5",
      label: "Approve Plan",
      Icon: ClipboardList,
      spanClass: "col-span-1 sm:col-span-4",
      cardClass:
        "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/75",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      iconClass: "text-[var(--accent-ochre)]",
      hasNextArrow: true,
    },
    {
      num: "6",
      label: "Build & Save",
      Icon: CheckCircle2,
      spanClass: "col-span-1 sm:col-span-4",
      cardClass:
        "border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/85",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      iconClass: "text-[var(--safety-green-ink)]",
      hasNextArrow: false,
    },
  ];

  return (
    <div role="region" aria-label="The AI Project Rhythm">
      <DiagramTitleBar title="The AI Project Rhythm" />
      <div className="p-4 sm:p-5">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-12 sm:gap-x-5 sm:gap-y-2.5">
          {stops.map((stop) => (
            <li key={stop.num} className={`relative ${stop.spanClass}`}>
              <div
                className={`flex h-full flex-col justify-between gap-2 rounded-xl border px-3 py-2.5 ${stop.cardClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${stop.badgeClass}`}
                  >
                    {stop.num}
                  </span>
                  <stop.Icon
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 ${stop.iconClass}`}
                  />
                </div>
                <span className="font-editorial text-xs font-semibold leading-snug text-[var(--ink-primary)] sm:text-[13px]">
                  {stop.label}
                </span>
              </div>
              {stop.hasNextArrow && (
                <ArrowRight
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[17px] top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 text-[var(--border-strong)] sm:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 3. 4 Everyday AI Building Blocks (/images/building-blocks-visual.webp) */
export function BuildingBlocksDiagram() {
  const blocks = [
    {
      term: "Skill",
      plain: "Saved Checklist",
      Icon: ClipboardCheck,
      cardClass:
        "border-[var(--accent-teal)]/45 bg-[var(--safety-green-bg)]/80",
      iconBoxClass: "bg-[var(--accent-teal)] text-white",
      plainClass:
        "border-[var(--accent-teal)]/25 bg-[var(--bg-surface)] text-[var(--safety-green-ink)]",
    },
    {
      term: "Connector",
      plain: "App Keycard",
      Icon: KeyRound,
      cardClass:
        "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/80",
      iconBoxClass: "bg-[var(--accent-ochre)] text-white",
      plainClass:
        "border-[var(--accent-ochre)]/25 bg-[var(--bg-surface)] text-[var(--safety-yellow-ink)]",
    },
    {
      term: "MCP",
      plain: "Universal Plug",
      Icon: Plug,
      cardClass: "border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/85",
      iconBoxClass: "bg-[var(--accent-teal-dark)] text-white",
      plainClass:
        "border-[var(--accent-teal)]/25 bg-[var(--bg-surface)] text-[var(--accent-teal-dark)]",
    },
    {
      term: "Orchestrator",
      plain: "Project Manager (+ You)",
      Icon: UserCheck,
      cardClass:
        "border-[var(--accent-terracotta)]/45 bg-[var(--bg-warm-tint)]/85",
      iconBoxClass: "bg-[var(--accent-terracotta)] text-white",
      plainClass:
        "border-[var(--accent-terracotta)]/25 bg-[var(--bg-surface)] text-[var(--accent-terracotta-dark)]",
    },
  ];

  return (
    <div role="region" aria-label="4 Everyday AI Building Blocks">
      <DiagramTitleBar title="4 Everyday AI Building Blocks" />
      <div className="p-4 sm:p-5">
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {blocks.map((block) => (
            <li
              key={block.term}
              className={`flex flex-wrap items-center justify-between gap-2.5 rounded-xl border p-3.5 sm:flex-col sm:flex-nowrap sm:items-start ${block.cardClass}`}
            >
              <div className="flex items-center gap-2.5 sm:w-full">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${block.iconBoxClass}`}
                >
                  <block.Icon className="h-4 w-4" />
                </span>
                <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                  {block.term}
                </p>
              </div>
              <span
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold sm:w-full ${block.plainClass}`}
              >
                {block.plain}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** 4. Your 3 App Safety Guardrails (/images/app-safety-gear.webp) */
export function AppSafetyGearDiagram() {
  const guardrails = [
    {
      kind: "git" as const,
      title: "Git = Save Points",
      action: "Rewind broken edits",
      Icon: History,
      cardClass: "border-[var(--accent-teal)]/40 bg-[var(--bg-sage-tint)]/75",
      iconBoxClass: "bg-[var(--accent-teal)] text-white",
      actionClass: "text-[var(--accent-teal-dark)]",
    },
    {
      kind: "venv" as const,
      title: "Virtual Env = Separate Box",
      action: "Keep tools isolated",
      Icon: Package,
      cardClass:
        "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/80",
      iconBoxClass: "bg-[var(--accent-ochre)] text-white",
      actionClass: "text-[var(--safety-yellow-ink)]",
    },
    {
      kind: "sandbox" as const,
      title: "Sandbox = Safe Practice",
      action: "Fake data only",
      Icon: ShieldCheck,
      cardClass:
        "border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/85",
      iconBoxClass: "bg-[var(--safety-green-ink)] text-white",
      actionClass: "text-[var(--safety-green-ink)]",
    },
  ];

  return (
    <div role="region" aria-label="Your 3 App Safety Guardrails">
      <DiagramTitleBar title="Your 3 App Safety Guardrails" />
      <div className="p-4 sm:p-5">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {guardrails.map((item) => (
            <li
              key={item.kind}
              className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 ${item.cardClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBoxClass}`}
                >
                  <item.Icon className="h-4 w-4" />
                </span>
                <GuardrailVisualSvg kind={item.kind} />
              </div>
              <div>
                <p className="font-editorial text-sm font-semibold leading-snug text-[var(--ink-primary)] sm:text-[15px]">
                  {item.title}
                </p>
                <p className={`mt-1 text-xs font-semibold ${item.actionClass}`}>
                  {item.action}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
