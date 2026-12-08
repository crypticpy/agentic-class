/**
 * Static slug-to-plain-title lookup for all 52 downloadable SKILL.md checklists.
 * Keeps client-side ProgressModal and 1-Page Readiness Briefs accurate on every route
 * without reading the filesystem at runtime.
 */
export const SKILL_PLAIN_TITLES: Record<string, string> = {
  "agent-build-reviewer": "Agent Build Reviewer",
  "agent-team-designer": "Agent Team Designer",
  "agent-work-reviewer": "Agent Work Reviewer",
  "ai-cost-seat-budget-estimator": "AI Seat Plan, Token Cost & Pilot Budget Estimator",
  "ai-council-validator": "AI Council Validator (4-Role Critique)",
  "ai-tool-maintenance-registry":
    "Team-to-Enterprise AI Tool Registry & Maintenance Planner",
  "budget-scenario-planner": "Department Budget & Scenario Planner",
  "business-case-builder": "Executive Business Case Builder",
  "charter-raci-builder": "Project Charter & RACI Matrix Builder",
  "comment-theme-coder": "Fair Open-Ended Comment Coder",
  "consulting-engagement-lead": "Consulting Engagement Lead",
  "dashboard-kpi-builder": "Dashboard & KPI Builder",
  "decision-router-builder": "Interactive Form & Process Decision Router",
  "design-story-critic": "Design & Story Critic",
  "event-flyer-brief": "Event Flyer & Poster Brief",
  "evidence-reader": "Evidence Reader",
  "first-app-coach": "First App Coach (Beyond Artifacts)",
  "governance-lanes-and-shadow-ai-plan":
    "3 Governance Lanes & Shadow AI Amnesty Planner",
  "interactive-event-builder": "Interactive Potluck & Party Invite Builder",
  "it-business-justification-request":
    "1-Page IT Connector Business Justification Builder",
  "leadership-risk-qa-kit": "Leadership & Staff Risk Q&A Kit Drafter",
  "meeting-action-extractor": "Meeting Notes to Action & Decision Log",
  "mini-app-spec": "Small Internal App Spec",
  "onboarding-hub-builder": "Mini Training Website & New-Hire Hub Builder",
  "peer-city-benchmarker": "Peer Organization Comparison",
  "pilot-to-production-gate-kit":
    "Pilot-to-Production Gate & Kill-Switch Planner",
  "plan-before-build": "Plan-Before-Build Gate",
  "pmo-tracker-builder": "Lightweight PMO & Project Tracker Builder",
  "process-mapper": "Operations Process Mapper & Improver",
  "project-instructions-writer": "Project House Rules Writer",
  "project-scaffolder": "Project Scaffolder (Stage 0 Setup)",
  "put-ai-to-work-coach": "Put AI to Work Coach",
  "red-team-critic": "Red Team Critic",
  "research-brief-writer": "Research Assignment Brief",
  "risk-value-opportunity-matrix":
    "Risk x Value Opportunity Matrix & Pilot Card Drafter",
  "skill-packager": "Skill Packager (Stage 6 Capture)",
  "solo-agile-product-loop": "Solo Product Owner & Agent Sprint Planner",
  "source-connector-auditor": "Source & Connector Auditor",
  "spreadsheet-reconciler": "Two-Sheet Spreadsheet Reconciler",
  "strategy-critic": "Executive Strategy Critic",
  "survey-story-builder": "Survey Results & Interactive Explainer Builder",
  "team-ai-guidelines-sheet": "1-Page Team AI Guidelines & Data Sheet Drafter",
  "team-newsletter-builder": "Monthly Team Newsletter & Win Spotlight Builder",
  "ticket-anomaly-analyzer": "Service Ticket Trend & Anomaly Analyzer",
  "training-sop-packager": "Training & SOP Packager",
  "trend-briefing-builder": "Trend Briefing",
  "vendor-embedded-ai-scorecard":
    "Vendor & Embedded-AI Scorecard Builder",
  "vendor-market-scanner": "Vendor & Market Scan",
  "vendor-quote-evaluator": "Vendor Quote & Proposal Comparator",
  "workflow-chainer": "Workflow Chain Builder",
  "workload-auditor": "Workload Auditor",
  "workshop-and-vendor-training-kit":
    "Workshop, Show-and-Tell & IT Partner Kit Drafter",
};

export const STATIC_SKILL_REFS: { slug: string; plainTitle: string }[] =
  Object.entries(SKILL_PLAIN_TITLES).map(([slug, plainTitle]) => ({
    slug,
    plainTitle,
  }));
