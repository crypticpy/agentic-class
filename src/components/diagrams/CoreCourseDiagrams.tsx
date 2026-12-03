import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Compass,
  Database,
  FileText,
  Folder,
  FolderCheck,
  FolderOpen,
  Globe,
  History,
  KeyRound,
  Laptop,
  LayoutGrid,
  ListChecks,
  Lock,
  MessageSquare,
  Package,
  Plug,
  SearchCheck,
  ShieldCheck,
  Table2,
  User,
  UserCheck,
  Users,
  XCircle,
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

/** 5. Open Chat vs. Grounded Notebook (/images/grounded-vs-open-chat.webp) */
export function GroundedVsOpenChatDiagram() {
  return (
    <div role="region" aria-label="Open Chat vs. Grounded Notebook">
      <DiagramTitleBar title="Open Chat vs. Grounded Notebook" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <section className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--accent-ochre)]/40 bg-[var(--bg-amber-tint)]/75 p-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-ochre)] text-white"
              >
                <Globe className="h-4 w-4" />
              </span>
              <h5 className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Open Chat
              </h5>
            </div>
            <ul className="space-y-2 text-xs font-medium text-[var(--ink-secondary)]">
              <li className="flex items-start gap-2">
                <XCircle
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ochre)]"
                />
                <span>Guesses from general web</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ochre)]"
                />
                <span>No clickable proof</span>
              </li>
            </ul>
          </section>

          <section className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/85 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-teal)] text-white"
                >
                  <Lock className="h-4 w-4" />
                </span>
                <h5 className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                  Grounded Notebook
                </h5>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--accent-teal)]/30 bg-[var(--bg-surface)] text-[var(--accent-teal)]"
              >
                <FileText className="h-3.5 w-3.5" />
              </span>
            </div>
            <ul className="space-y-2 text-xs font-medium text-[var(--ink-primary)]">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                />
                <span>Locked to your PDFs</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                />
                <span>
                  Clickable{" "}
                  <span className="inline-flex items-center rounded border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-1 py-0.5 font-mono text-[11px] font-bold leading-none text-[var(--accent-teal-dark)]">
                    [1]
                  </span>{" "}
                  section links
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                />
                <span>Says &quot;Not in source&quot;</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

/** 6. Spot 5 Spreadsheet Traps First (/images/five-csv-traps.webp) */
export function FiveCsvTrapsDiagram() {
  const traps = [
    {
      num: "1",
      label: "Mixed date formats",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      pillClass:
        "border-[var(--accent-ochre)]/40 bg-[var(--bg-amber-tint)]/80 text-[var(--ink-primary)]",
    },
    {
      num: "2",
      label: "Duplicate row (x2)",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
      pillClass:
        "border-[var(--accent-terracotta)]/40 bg-[var(--safety-red-bg)]/80 text-[var(--ink-primary)]",
    },
    {
      num: "3",
      label: "Blank revenue cell",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      pillClass:
        "border-[var(--accent-ochre)]/40 bg-[var(--bg-amber-tint)]/80 text-[var(--ink-primary)]",
    },
    {
      num: "4",
      label: 'Number as "text"',
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
      pillClass:
        "border-[var(--accent-terracotta)]/40 bg-[var(--safety-red-bg)]/80 text-[var(--ink-primary)]",
    },
    {
      num: "5",
      label: "Missing November row",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      pillClass:
        "border-[var(--accent-teal)]/40 bg-[var(--bg-sage-tint)]/85 text-[var(--ink-primary)]",
    },
  ];

  return (
    <div role="region" aria-label="Spot 5 Spreadsheet Traps First">
      <DiagramTitleBar title="Spot 5 Spreadsheet Traps First" />
      <div className="p-3.5 sm:p-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[1.25fr_1fr] sm:items-center">
          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-[11px] sm:text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 text-[var(--ink-secondary)]">
                  <th scope="col" className="px-2.5 py-2 font-semibold">
                    Month
                  </th>
                  <th scope="col" className="px-2.5 py-2 font-semibold">
                    Program
                  </th>
                  <th
                    scope="col"
                    className="px-2.5 py-2 text-right font-semibold"
                  >
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]/80 font-mono text-[var(--ink-primary)]">
                <tr>
                  <td className="bg-[var(--bg-amber-tint)]/85 px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-ochre)] font-sans text-[10px] font-bold text-white">
                        1
                      </span>
                      <span className="leading-tight font-semibold text-[var(--safety-yellow-ink)]">
                        Oct 2026
                        <br />
                        2026-10
                      </span>
                    </span>
                  </td>
                  <td className="px-2.5 py-1.5 font-sans">Swim</td>
                  <td className="px-2.5 py-1.5 text-right">420</td>
                </tr>
                <tr>
                  <td className="px-2.5 py-1.5">Sep</td>
                  <td className="bg-[var(--safety-red-bg)]/85 px-2.5 py-1.5 font-sans">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--safety-red-ink)]">
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-terracotta)] text-[10px] font-bold text-white">
                        2
                      </span>
                      <span>Swim (x2)</span>
                    </span>
                  </td>
                  <td className="px-2.5 py-1.5 text-right">380</td>
                </tr>
                <tr>
                  <td className="px-2.5 py-1.5">Oct</td>
                  <td className="px-2.5 py-1.5 font-sans">Garden</td>
                  <td className="bg-[var(--bg-amber-tint)]/85 px-2.5 py-1.5 text-right">
                    <span className="inline-flex items-center justify-end gap-1 rounded border border-dashed border-[var(--accent-ochre)] px-1.5 py-0.5 font-semibold text-[var(--safety-yellow-ink)]">
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-ochre)] font-sans text-[10px] font-bold text-white">
                        3
                      </span>
                      <span>[blank]</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-2.5 py-1.5">Oct</td>
                  <td className="px-2.5 py-1.5 font-sans">Tennis</td>
                  <td className="bg-[var(--safety-red-bg)]/85 px-2.5 py-1.5 text-right">
                    <span className="inline-flex items-center justify-end gap-1 font-semibold text-[var(--safety-red-ink)]">
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-terracotta)] font-sans text-[10px] font-bold text-white">
                        4
                      </span>
                      <span>&quot;2,072&quot;</span>
                    </span>
                  </td>
                </tr>
                <tr className="bg-[var(--bg-sage-tint)]/75 text-[var(--accent-teal-dark)]">
                  <td className="border-t border-dashed border-[var(--accent-teal)]/55 px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] font-sans text-[10px] font-bold text-white">
                        5
                      </span>
                      <span>Nov</span>
                    </span>
                  </td>
                  <td className="border-t border-dashed border-[var(--accent-teal)]/55 px-2.5 py-1.5 font-sans font-medium">
                    Senior Fit
                  </td>
                  <td className="border-t border-dashed border-[var(--accent-teal)]/55 px-2.5 py-1.5 text-right font-sans font-semibold">
                    Missing
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <ol className="flex flex-col gap-2">
            {traps.map((trap) => (
              <li
                key={trap.num}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${trap.pillClass}`}
              >
                <span
                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${trap.badgeClass}`}
                >
                  {trap.num}
                </span>
                <span>{trap.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** 7. Who Chooses the Steps? (/images/who-decides-diagram.webp) */
export function WhoDecidesDiagram() {
  const modes = [
    {
      num: "1",
      title: "Chat",
      who: "You decide now",
      fit: "One-off tasks",
      featured: false,
      Icon: MessageSquare,
      cardClass: "border-[var(--border-subtle)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--ink-secondary)] text-white",
      iconClass: "text-[var(--ink-secondary)]",
      whoClass: "text-[var(--ink-primary)]",
    },
    {
      num: "2",
      title: "Checklist",
      who: "You set steps once",
      fit: "Weekly routines",
      featured: true,
      Icon: ListChecks,
      cardClass:
        "border-[var(--accent-teal)]/55 bg-[var(--safety-green-bg)]/85",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      iconClass: "text-[var(--accent-teal)]",
      whoClass: "text-[var(--safety-green-ink)]",
    },
    {
      num: "3",
      title: "Agent",
      who: "AI picks steps",
      fit: "Open-ended goals",
      featured: false,
      Icon: Compass,
      cardClass:
        "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/80",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      iconClass: "text-[var(--accent-ochre)]",
      whoClass: "text-[var(--safety-yellow-ink)]",
    },
  ];

  return (
    <div role="region" aria-label="Who Chooses the Steps?">
      <DiagramTitleBar title="Who Chooses the Steps?" />
      <div className="p-4 sm:p-5">
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {modes.map((mode) => (
            <li
              key={mode.num}
              className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 ${mode.cardClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${mode.badgeClass}`}
                >
                  {mode.num}
                </span>
                {mode.featured ? (
                  <span className="rounded-full border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--safety-green-ink)]">
                    Most Common
                  </span>
                ) : (
                  <mode.Icon
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 ${mode.iconClass}`}
                  />
                )}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  {mode.featured && (
                    <mode.Icon
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 ${mode.iconClass}`}
                    />
                  )}
                  <p className="font-editorial text-sm font-semibold leading-snug text-[var(--ink-primary)] sm:text-[15px]">
                    {mode.title}
                  </p>
                </div>
                <p className={`mt-1 text-xs font-semibold ${mode.whoClass}`}>
                  {mode.who}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {mode.fit}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 8. Your Project Folder (/images/project-folder-anatomy.webp) */
export function ProjectFolderAnatomyDiagram() {
  const entries = [
    {
      name: "Project_Brief",
      summary: "1-page goal & limits",
      Icon: FileText,
      rowClass:
        "border-[var(--accent-ochre)]/35 bg-[var(--bg-amber-tint)]/75",
      iconClass: "text-[var(--accent-ochre)]",
    },
    {
      name: "01_Sources",
      summary: "Official PDFs & data",
      Icon: Folder,
      rowClass: "border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/80",
      iconClass: "text-[var(--accent-teal)]",
    },
    {
      name: "02_Notes",
      summary: "Verified cited facts",
      Icon: Folder,
      rowClass: "border-[var(--accent-teal)]/25 bg-[var(--bg-sage-tint)]/45",
      iconClass: "text-[var(--accent-teal-dark)]",
    },
    {
      name: "03_Drafts",
      summary: "Working drafts & edits",
      Icon: Folder,
      rowClass: "border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55",
      iconClass: "text-[var(--ink-secondary)]",
    },
    {
      name: "04_Final",
      summary: "Approved work & checklist",
      Icon: FolderCheck,
      rowClass:
        "border-[var(--accent-teal)]/45 bg-[var(--safety-green-bg)]/85",
      iconClass: "text-[var(--safety-green-ink)]",
    },
  ];

  return (
    <div role="region" aria-label="Your Project Folder">
      <DiagramTitleBar title="Your Project Folder" />
      <div className="p-4 sm:p-5">
        <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/70 px-3.5 py-2">
            <FolderOpen
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
            />
            <span className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
              Project_Folder/
            </span>
          </div>
          <ul className="space-y-2 p-3 sm:p-3.5">
            {entries.map((entry) => (
              <li
                key={entry.name}
                className={`flex flex-col gap-0.5 rounded-lg border px-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${entry.rowClass}`}
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--ink-primary)]">
                  <entry.Icon
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 ${entry.iconClass}`}
                  />
                  <span>{entry.name}</span>
                </span>
                <span className="pl-6 text-xs text-[var(--ink-secondary)] sm:pl-0 sm:text-right">
                  {entry.summary}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** 9. The 4-Role AI Council (/images/ai-council-roles.webp) */
export function AiCouncilRolesDiagram() {
  const topRoles = [
    {
      num: "1",
      name: "Strategy",
      focus: "Goal & clarity",
      Icon: Compass,
      cardClass: "border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/75",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      iconClass: "text-[var(--accent-teal)]",
    },
    {
      num: "2",
      name: "Design",
      focus: "Cut clutter",
      Icon: LayoutGrid,
      cardClass:
        "border-[var(--accent-ochre)]/40 bg-[var(--bg-amber-tint)]/75",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      iconClass: "text-[var(--accent-ochre)]",
    },
  ];

  const bottomRoles = [
    {
      num: "3",
      name: "Skeptic",
      focus: "Verify facts",
      Icon: SearchCheck,
      cardClass:
        "border-[var(--accent-terracotta)]/40 bg-[var(--bg-warm-tint)]/85",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
      iconClass: "text-[var(--accent-terracotta)]",
    },
    {
      num: "4",
      name: "End-User",
      focus: "Staff usability",
      Icon: User,
      cardClass: "border-[var(--border-strong)]/70 bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--ink-secondary)] text-white",
      iconClass: "text-[var(--ink-secondary)]",
    },
  ];

  return (
    <div role="region" aria-label="The 4-Role AI Council">
      <DiagramTitleBar title="The 4-Role AI Council" />
      <div className="p-4 sm:p-5">
        <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {topRoles.map((role) => (
            <li
              key={role.num}
              className={`flex items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 ${role.cardClass}`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${role.badgeClass}`}
                >
                  {role.num}
                </span>
                <div>
                  <p className="font-editorial text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                    {role.name}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {role.focus}
                  </p>
                </div>
              </div>
              <role.Icon
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 ${role.iconClass}`}
              />
            </li>
          ))}
        </ol>

        <div className="my-2.5 flex flex-col items-center">
          <svg
            viewBox="0 0 240 16"
            className="hidden h-4 w-60 text-[var(--accent-teal)] sm:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M40 0V8H200V0M120 8V16"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.45"
            />
          </svg>
          <div className="flex items-center gap-3 rounded-2xl border-2 border-[var(--accent-teal)] bg-[var(--safety-green-bg)]/90 px-4 py-2.5">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-white"
            >
              <UserCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="font-editorial text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                YOU Decide
              </p>
              <p className="text-xs font-semibold text-[var(--safety-green-ink)]">
                Accept or Reject
              </p>
            </div>
          </div>
          <svg
            viewBox="0 0 240 16"
            className="hidden h-4 w-60 text-[var(--accent-teal)] sm:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M120 0V8M40 16V8H200V16"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.45"
            />
          </svg>
        </div>

        <ol start={3} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {bottomRoles.map((role) => (
            <li
              key={role.num}
              className={`flex items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 ${role.cardClass}`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${role.badgeClass}`}
                >
                  {role.num}
                </span>
                <div>
                  <p className="font-editorial text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                    {role.name}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {role.focus}
                  </p>
                </div>
              </div>
              <role.Icon
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 ${role.iconClass}`}
              />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 10. Where App Data Lives (/images/where-app-data-lives.webp) */
export function WhereAppDataLivesDiagram() {
  const tiers = [
    {
      num: "1",
      title: "This Browser",
      scope: "Solo practice",
      detail: "One computer only",
      Icon: Laptop,
      cardClass: "border-[var(--border-subtle)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--ink-secondary)] text-white",
      iconClass: "text-[var(--ink-secondary)]",
      scopeClass: "text-[var(--ink-primary)]",
    },
    {
      num: "2",
      title: "List or Sheet",
      scope: "Small team",
      detail: "IT already supports",
      Icon: Table2,
      cardClass:
        "border-[var(--accent-teal)]/55 bg-[var(--safety-green-bg)]/85",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      iconClass: "text-[var(--accent-teal)]",
      scopeClass: "text-[var(--safety-green-ink)]",
    },
    {
      num: "3",
      title: "Shared Database",
      scope: "Larger apps",
      detail: "Logins & IT review",
      Icon: Database,
      cardClass:
        "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/80",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      iconClass: "text-[var(--accent-ochre)]",
      scopeClass: "text-[var(--safety-yellow-ink)]",
    },
  ];

  return (
    <div role="region" aria-label="Where App Data Lives">
      <DiagramTitleBar title="Where App Data Lives" />
      <div className="p-4 sm:p-5">
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {tiers.map((tier) => (
            <li
              key={tier.num}
              className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 ${tier.cardClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${tier.badgeClass}`}
                >
                  {tier.num}
                </span>
                <tier.Icon
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 ${tier.iconClass}`}
                />
              </div>
              <div>
                <p className="font-editorial text-sm font-semibold leading-snug text-[var(--ink-primary)] sm:text-[15px]">
                  {tier.title}
                </p>
                <p className={`mt-1 text-xs font-semibold ${tier.scopeClass}`}>
                  {tier.scope}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {tier.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
