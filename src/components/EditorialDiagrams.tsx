import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  Clock,
  Database,
  Gauge,
  Lock,
  OctagonAlert,
  RotateCcw,
  ShieldAlert,
  Users,
  Zap,
} from "lucide-react";
import { assetUrl } from "@/lib/assetUrl";
import {
  ChainWithGatesDiagram,
  ChatVsAgentToolDiagram,
  DiagramTitleBar,
  EngagementPhasesDiagram,
  FiveLevelsDiagram,
  MorningDeskDiagram,
  PermissionDialDiagram,
  ProjectLoopDiagram,
  ReadyWhenYouArriveDiagram,
  ResearchBriefDiagram,
  TenMinuteReviewDiagram,
  ThreeTestsDiagram,
} from "./diagrams/WorkflowDiagrams";
import {
  AiCouncilRolesDiagram,
  AppSafetyGearDiagram,
  BuildingBlocksDiagram,
  FiveCsvTrapsDiagram,
  FourStageJourneyDiagram,
  GroundedVsOpenChatDiagram,
  PlaybookJourneyDiagram,
  ProjectFolderAnatomyDiagram,
  WhereAppDataLivesDiagram,
  WhoDecidesDiagram,
} from "./diagrams/CoreCourseDiagrams";
import {
  LeadEmbeddedAiDiagram,
  LeadHeroPillarsDiagram,
  LeadItKeycardScopeDiagram,
  LeadLeadingTeamsDiagram,
  LeadLearningEcosystemDiagram,
  LeadSignOffTiersDiagram,
  LeadSixChecksDiagram,
  StandingTeamMemoryDiagram,
} from "./diagrams/LeadGovernDiagrams";
import {
  AgentLoopDiagram,
  AgentWorkbenchDiagram,
  AiAsTeacherDiagram,
  ConnectorsKeycardDiagram,
  ContextDeskDiagram,
  ControlRoomDiagram,
  FleetDeskDiagram,
  GoodEnoughEvalDiagram,
  KeepingUpMonthlyDiagram,
  OrchestrationPatternsDiagram,
  ProjectIdeasFilterDiagram,
  RunYourOwnAgentDiagram,
  SimpleWinsRampDiagram,
  SubAgentsDeskDiagram,
  TeamChatBotsDiagram,
} from "./diagrams/FieldGuideDiagrams";

export interface EditorialFigureProps {
  src: string;
  alt: string;
  diagramKey?: string;
  width?: number;
  height?: number;
  className?: string;
  caption?: ReactNode;
}

/** 1. Priority Matrix (/images/lead-risk-value-quadrant.webp) */
function RiskValueMatrixDiagram() {
  return (
    <div role="region" aria-label="Priority Matrix">
      <DiagramTitleBar title="Priority Matrix" />
      <div className="p-4 sm:p-5">
        {/* Column axis + Hard Risk Gate header */}
        <div className="mb-2.5 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <p className="text-center text-xs font-bold uppercase tracking-wider text-[var(--safety-green-ink)]">
            Low Risk
          </p>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-terracotta)] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
            <ShieldAlert aria-hidden="true" className="h-3 w-3 shrink-0" />
            <span>Hard Risk Gate</span>
          </span>
          <p className="text-center text-xs font-bold uppercase tracking-wider text-[var(--safety-red-ink)]">
            High Risk
          </p>
        </div>

        {/* Row 1: High Value */}
        <div className="mb-1.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent-teal-dark)]">
          <ArrowUp aria-hidden="true" className="h-3 w-3" />
          <span>High Value</span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 sm:gap-3">
          {/* Top-Left: Start Here */}
          <div className="rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)] p-3 sm:p-4">
            <p className="font-editorial text-sm font-semibold text-[var(--safety-green-ink)] sm:text-base">
              Start Here
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)] sm:text-[13px]">
              Public, fast check
            </p>
          </div>

          {/* Center Vertical Dashed Hard Risk Gate */}
          <div
            aria-hidden="true"
            className="flex justify-center px-0.5 sm:px-1"
          >
            <div className="h-full border-l-2 border-dashed border-[var(--accent-terracotta)]" />
          </div>

          {/* Top-Right: IT & Legal */}
          <div className="rounded-xl border border-[var(--accent-ochre)]/50 bg-[var(--bg-amber-tint)] p-3 sm:p-4">
            <p className="font-editorial text-sm font-semibold text-[var(--safety-yellow-ink)] sm:text-base">
              IT &amp; Legal
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)] sm:text-[13px]">
              Sensitive data
            </p>
          </div>
        </div>

        {/* Row 2: Low Value */}
        <div className="mb-1.5 mt-3 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          <ArrowDown aria-hidden="true" className="h-3 w-3" />
          <span>Low</span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 sm:gap-3">
          {/* Bottom-Left: Practice */}
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 sm:p-4">
            <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
              Practice
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)] sm:text-[13px]">
              Safe warm-ups
            </p>
          </div>

          {/* Center Vertical Dashed Hard Risk Gate */}
          <div
            aria-hidden="true"
            className="flex justify-center px-0.5 sm:px-1"
          >
            <div className="h-full border-l-2 border-dashed border-[var(--accent-terracotta)]" />
          </div>

          {/* Bottom-Right: Do Not Do */}
          <div className="rounded-xl border border-[var(--accent-terracotta)]/45 bg-[var(--safety-red-bg)] p-3 sm:p-4">
            <p className="font-editorial text-sm font-semibold text-[var(--safety-red-ink)] sm:text-base">
              Do Not Do
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)] sm:text-[13px]">
              Low payoff
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 2. AI Budget Pyramid (/images/lead-cost-decision-tree.webp) */
function CostDecisionTreeDiagram() {
  const tiers = [
    {
      title: "Plan C: Metered Credits & API",
      meta: "Shared bots · Hard cap",
      widthClass: "w-[84%] sm:w-[52%]",
      cardClass:
        "border-[var(--accent-terracotta)]/50 bg-[var(--bg-warm-tint)]",
      iconClass: "text-[var(--accent-terracotta)]",
      metaClass: "text-[var(--accent-terracotta-dark)]",
      Icon: Gauge,
    },
    {
      title: "Plan B: Paid Work Seat",
      meta: "15-30% daily · 90-day check",
      widthClass: "w-[92%] sm:w-[74%]",
      cardClass:
        "border-[var(--accent-ochre)]/50 bg-[var(--bg-amber-tint)]",
      iconClass: "text-[var(--accent-ochre)]",
      metaClass: "text-[var(--safety-yellow-ink)]",
      Icon: Users,
    },
    {
      title: "Plan A: Included Chat",
      meta: "60-75% staff · $0 extra",
      widthClass: "w-full",
      cardClass:
        "border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]",
      iconClass: "text-[var(--accent-teal)]",
      metaClass: "text-[var(--safety-green-ink)]",
      Icon: CheckCircle2,
    },
  ];

  return (
    <div role="region" aria-label="AI Budget Pyramid">
      <DiagramTitleBar title="AI Budget Pyramid" />
      <div className="p-4 sm:p-5">
        <ol className="flex flex-col items-center gap-2.5">
          {tiers.map((tier) => (
            <li
              key={tier.title}
              className={`rounded-xl border px-4 py-3 text-center ${tier.widthClass} ${tier.cardClass}`}
            >
              <div className="flex items-center justify-center gap-2">
                <tier.Icon
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 ${tier.iconClass}`}
                />
                <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                  {tier.title}
                </p>
              </div>
              <p className={`mt-0.5 text-xs font-medium ${tier.metaClass}`}>
                {tier.meta}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 3. Governance Lanes (/images/lead-governance-lanes.webp) */
function GovernanceLanesDiagram() {
  const lanes = [
    {
      title: "Lane 1: Everyday Safe",
      chips: ["Approved chat", "Green data", "Instant"],
      laneClass:
        "border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-teal)] bg-[var(--safety-green-bg)]/70",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      chipClass:
        "border-[var(--accent-teal)]/25 bg-[var(--bg-surface)] text-[var(--safety-green-ink)]",
      Icon: Zap,
    },
    {
      title: "Lane 2: Embedded Vendor",
      chips: ["Built-in", "Yellow data", "Quick check"],
      laneClass:
        "border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-ochre)] bg-[var(--bg-amber-tint)]/75",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      chipClass:
        "border-[var(--accent-ochre)]/25 bg-[var(--bg-surface)] text-[var(--safety-yellow-ink)]",
      Icon: Clock,
    },
    {
      title: "Lane 3: Connected & Shared",
      chips: ["Live systems", "IT gate", "Off-switch"],
      laneClass:
        "border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-terracotta)] bg-[var(--bg-warm-tint)]/85",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
      chipClass:
        "border-[var(--accent-terracotta)]/25 bg-[var(--bg-surface)] text-[var(--accent-terracotta-dark)]",
      Icon: Lock,
    },
  ];

  return (
    <div role="region" aria-label="Governance Lanes">
      <DiagramTitleBar title="Governance Lanes" />
      <div className="p-4 sm:p-5">
        <ol className="flex flex-col gap-2.5">
          {lanes.map((lane) => (
            <li
              key={lane.title}
              className={`flex flex-col gap-2 rounded-xl border px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between ${lane.laneClass}`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${lane.badgeClass}`}
                >
                  <lane.Icon className="h-3.5 w-3.5" />
                </span>
                <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                  {lane.title}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {lane.chips.map((chip) => (
                  <span
                    key={chip}
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${lane.chipClass}`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>

        {/* Stop Strip */}
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--accent-terracotta)]/40 bg-[var(--safety-red-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--safety-red-ink)]">
          <OctagonAlert
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]"
          />
          <span>Red data (PII, HR): Never in chat</span>
        </div>
      </div>
    </div>
  );
}

/** 4. Shared Maintenance (/images/lead-ongoing-maintenance.webp) */
function OngoingMaintenanceDiagram() {
  const ownerItems = [
    "Owner + backup",
    "Fresh source files",
    "Quarterly test",
  ];
  const itItems = [
    "Security & spend caps",
    "Model change alerts",
    "Yearly cleanup",
  ];

  return (
    <div role="region" aria-label="Shared Maintenance">
      <DiagramTitleBar title="Shared Maintenance" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
          {/* Left Panel: First Line, Department Owner */}
          <div className="rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--bg-sage-tint)]/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-teal-dark)]">
              First line
            </p>
            <p className="mt-0.5 font-editorial text-sm font-semibold text-[var(--accent-teal-dark)] sm:text-base">
              Department Owner
            </p>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {ownerItems.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[var(--accent-teal)]/20 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Center Registry Bridge */}
          <div className="flex flex-col items-center justify-center gap-1.5 md:flex-row md:gap-2">
            <ArrowUpDown
              aria-hidden="true"
              className="h-4 w-4 text-[var(--accent-ochre)] md:hidden"
            />
            <ArrowLeftRight
              aria-hidden="true"
              className="hidden h-4 w-4 shrink-0 text-[var(--accent-teal)] md:block"
            />
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-ochre)]/60 bg-[var(--bg-amber-tint)] px-3.5 py-2 shadow-2xs">
              <Database
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--safety-yellow-ink)]"
              />
              <span className="font-editorial text-xs font-semibold text-[var(--ink-primary)] sm:text-sm">
                Shared Registry
              </span>
            </div>
            <ArrowLeftRight
              aria-hidden="true"
              className="hidden h-4 w-4 shrink-0 text-[var(--accent-terracotta)] md:block"
            />
            <ArrowUpDown
              aria-hidden="true"
              className="h-4 w-4 text-[var(--accent-ochre)] md:hidden"
            />
          </div>

          {/* Right Panel: Second Line, Central IT */}
          <div className="rounded-xl border border-[var(--accent-terracotta)]/45 bg-[var(--bg-warm-tint)]/80 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-terracotta-dark)]">
              Second line
            </p>
            <p className="mt-0.5 font-editorial text-sm font-semibold text-[var(--accent-terracotta-dark)] sm:text-base">
              Central IT
            </p>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {itItems.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[var(--accent-terracotta)]/20 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 5. Solo Agile Loop (/images/solo-agile-product-loop.webp) */
function SoloAgileLoopDiagram() {
  const topSteps = [
    {
      num: "1",
      label: "Write 1 Slice",
      note: "(3 checks)",
      cardClass: "border-[var(--accent-teal)]/45 bg-[var(--safety-green-bg)]",
      badgeClass: "bg-[var(--accent-teal)] text-white",
    },
    {
      num: "2",
      label: "Build Only That",
      note: null,
      cardClass: "border-[var(--border-strong)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--accent-teal-dark)] text-white",
    },
    {
      num: "3",
      label: "Test by Hand",
      note: null,
      cardClass: "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
    },
  ];

  const bottomSteps = [
    {
      num: "4",
      label: "Save & Note",
      cardClass: "border-[var(--border-strong)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
    },
    {
      num: "5",
      label: "Watch 1 User",
      cardClass:
        "border-[var(--accent-terracotta)]/45 bg-[var(--bg-warm-tint)]",
      badgeClass: "bg-[var(--accent-terracotta-dark)] text-white",
    },
  ];

  return (
    <div role="region" aria-label="Solo Agile Loop">
      <DiagramTitleBar title="Solo Agile Loop" />
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-2.5">
          {/* Top Row: Steps 1 -> 2 -> 3 */}
          <ol className="order-1 flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-2">
            {topSteps.map((step, idx) => (
              <li
                key={step.num}
                className="flex flex-col sm:flex-1 sm:flex-row sm:items-center sm:gap-2"
              >
                <div
                  className={`flex flex-1 items-center gap-2.5 rounded-xl border px-3.5 py-3 sm:flex-col sm:items-start sm:gap-1 ${step.cardClass}`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${step.badgeClass}`}
                  >
                    {step.num}
                  </span>
                  <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                    {step.label}{" "}
                    {step.note && (
                      <span className="font-sans text-xs font-medium text-[var(--ink-secondary)]">
                        {step.note}
                      </span>
                    )}
                  </p>
                </div>
                {idx < topSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex justify-center py-0.5 text-[var(--border-strong)] sm:py-0"
                  >
                    <ArrowDown className="h-4 w-4 sm:hidden" />
                    <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" />
                  </div>
                )}
              </li>
            ))}
          </ol>

          {/* Mobile step 3 -> 4 bridge */}
          <div
            aria-hidden="true"
            className="order-2 flex justify-center text-[var(--border-strong)] sm:hidden"
          >
            <ArrowDown className="h-4 w-4" />
          </div>

          {/* Turn Rail: Desktop middle (Left return up to 1, Right down from 3); Mobile bottom */}
          <div className="order-4 flex items-center justify-center sm:order-2 sm:justify-between sm:px-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--accent-teal)]/60 bg-[var(--bg-sage-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5 sm:hidden" />
              <ArrowUp
                aria-hidden="true"
                className="hidden h-3.5 w-3.5 sm:block"
              />
              <span>Repeat</span>
            </span>
            <span
              aria-hidden="true"
              className="hidden items-center justify-center text-[var(--accent-ochre)] sm:flex"
            >
              <ArrowDown className="h-4 w-4" />
            </span>
          </div>

          {/* Bottom Row: DOM order 4 -> 5; visually 5 <- 4 on sm+ */}
          <ol
            start={4}
            className="order-3 flex flex-col gap-2 sm:flex-row-reverse sm:items-stretch sm:justify-center sm:gap-2 sm:px-8"
          >
            {bottomSteps.map((step, idx) => (
              <li
                key={step.num}
                className="flex flex-col sm:flex-1 sm:flex-row-reverse sm:items-center sm:gap-2"
              >
                <div
                  className={`flex flex-1 items-center gap-2.5 rounded-xl border px-3.5 py-3 sm:flex-col sm:items-start sm:gap-1 ${step.cardClass}`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${step.badgeClass}`}
                  >
                    {step.num}
                  </span>
                  <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                    {step.label}
                  </p>
                </div>
                {idx === 0 && (
                  <div
                    aria-hidden="true"
                    className="flex justify-center py-0.5 text-[var(--border-strong)] sm:py-0"
                  >
                    <ArrowDown className="h-4 w-4 sm:hidden" />
                    <ArrowLeft className="hidden h-4 w-4 shrink-0 sm:block" />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

const STRUCTURED_DIAGRAMS: Record<string, ComponentType> = {
  // Wave 1 (10 diagrams)
  "/images/lead-risk-value-quadrant.webp": RiskValueMatrixDiagram,
  "/images/lead-cost-decision-tree.webp": CostDecisionTreeDiagram,
  "/images/lead-governance-lanes.webp": GovernanceLanesDiagram,
  "/images/lead-ongoing-maintenance.webp": OngoingMaintenanceDiagram,
  "/images/solo-agile-product-loop.webp": SoloAgileLoopDiagram,
  "/images/five-levels-ladder.webp": FiveLevelsDiagram,
  "/images/research-brief-anatomy.webp": ResearchBriefDiagram,
  "/images/chain-with-gates.webp": ChainWithGatesDiagram,
  "/images/engagement-phases.webp": EngagementPhasesDiagram,
  "/images/project-loop.webp": ProjectLoopDiagram,
  // Wave 2: Core Course & Starter App (4 diagrams)
  "/images/four-stage-journey.webp": FourStageJourneyDiagram,
  "/images/playbook-journey.webp": PlaybookJourneyDiagram,
  "/images/building-blocks-visual.webp": BuildingBlocksDiagram,
  "/images/app-safety-gear.webp": AppSafetyGearDiagram,
  // Wave 2: Lead & Govern + Team Memory (6 diagrams)
  "/images/guide-leading-governance.webp": LeadHeroPillarsDiagram,
  "lead-signoff-tiers": LeadSignOffTiersDiagram,
  "/images/lead-learning-ecosystem.webp": LeadLearningEcosystemDiagram,
  "/images/lead-it-connector-gate.webp": LeadItKeycardScopeDiagram,
  "/images/guide-leading-teams.webp": LeadLeadingTeamsDiagram,
  "/images/standing-team-memory.webp": StandingTeamMemoryDiagram,
  // Wave 2: AI Concepts Field Guide (7 diagrams)
  "/images/guide-ai-as-teacher.webp": AiAsTeacherDiagram,
  "/images/guide-project-ideas.webp": ProjectIdeasFilterDiagram,
  "/images/guide-connectors.webp": ConnectorsKeycardDiagram,
  "/images/guide-team-chat-agents.webp": TeamChatBotsDiagram,
  "/images/guide-agent-workbench.webp": AgentWorkbenchDiagram,
  "/images/guide-run-your-own.webp": RunYourOwnAgentDiagram,
  "/images/guide-agent-loop.webp": AgentLoopDiagram,
  // Wave 3: Core Course & Starter App (6 diagrams)
  "/images/grounded-vs-open-chat.webp": GroundedVsOpenChatDiagram,
  "/images/five-csv-traps.webp": FiveCsvTrapsDiagram,
  "/images/who-decides-diagram.webp": WhoDecidesDiagram,
  "/images/project-folder-anatomy.webp": ProjectFolderAnatomyDiagram,
  "/images/ai-council-roles.webp": AiCouncilRolesDiagram,
  "/images/where-app-data-lives.webp": WhereAppDataLivesDiagram,
  // Wave 3: Workflows, Folder Tools & Lead & Govern (8 diagrams)
  "/images/ten-minute-review.webp": TenMinuteReviewDiagram,
  "/images/ready-when-you-arrive.webp": ReadyWhenYouArriveDiagram,
  "/images/morning-desk.webp": MorningDeskDiagram,
  "/images/chat-vs-agent-tool.webp": ChatVsAgentToolDiagram,
  "/images/permission-dial.webp": PermissionDialDiagram,
  "/images/three-tests.webp": ThreeTestsDiagram,
  "/images/lead-embedded-ai-sweep.webp": LeadEmbeddedAiDiagram,
  "/images/guide-six-questions.webp": LeadSixChecksDiagram,
  // Wave 3: AI Concepts Field Guide (8 diagrams)
  "/images/guide-good-enough.webp": GoodEnoughEvalDiagram,
  "/images/guide-simple-wins.webp": SimpleWinsRampDiagram,
  "/images/guide-keeping-up.webp": KeepingUpMonthlyDiagram,
  "/images/guide-context-desk.webp": ContextDeskDiagram,
  "/images/guide-sub-agents.webp": SubAgentsDeskDiagram,
  "/images/guide-orchestration-patterns.webp": OrchestrationPatternsDiagram,
  "/images/guide-fleet.webp": FleetDeskDiagram,
  "/images/guide-control-room.webp": ControlRoomDiagram,
};

export function EditorialFigure({
  src,
  alt,
  diagramKey,
  width = 1376,
  height = 768,
  className = "",
  caption,
}: EditorialFigureProps) {
  const DiagramComponent = STRUCTURED_DIAGRAMS[diagramKey ?? src];

  if (DiagramComponent) {
    return (
      <figure
        aria-label={caption ? alt : undefined}
        className={`overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-xs ${className}`.trim()}
      >
        <DiagramComponent />
        {caption ? (
          <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--ink-muted)]">
            {caption}
          </figcaption>
        ) : (
          <figcaption className="sr-only">{alt}</figcaption>
        )}
      </figure>
    );
  }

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
        <p className="mt-1.5 border-t border-[var(--border-subtle)] pt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {alt}
        </p>
      </details>
    </figure>
  );
}
