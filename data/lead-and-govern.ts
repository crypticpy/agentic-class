import raw from "./lead-and-govern.json";

export const LEAD_GOVERN_ROUTE = "/field-guide";

export interface LeadCitation {
  title: string;
  publisher: string;
  year: string;
  url: string;
  why: string;
}

export interface LeadQA {
  question: string;
  answer: string;
}

export interface LeadModule {
  id: string;
  pillarId: string;
  order: number;
  title: string;
  plain: string;
  oneLine: string;
  minutes: number;
  image?: { src: string; alt: string };
  explain: string[];
  frameworkTitle: string;
  frameworkParts: { name: string; text: string }[];
  scenario: { title: string; text: string[] };
  doThis: string[];
  avoidThis: string[];
  leadershipQAs: LeadQA[];
  citations: LeadCitation[];
  templateSlug: string;
  coachTopic: string;
  coachQuestions: string[];
  askYourself: string[];
}

export interface LeadPillar {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  summary: string;
}

export interface LeadTemplate {
  slug: string;
  title: string;
  pillarId: string;
  moduleId: string;
  summary: string;
  bestFor: string;
  downloadMdUrl: string;
  skillSlug: string;
}

interface LeadGovernRaw {
  checkedOn: string;
  coachPreamble: string;
  pillars: LeadPillar[];
  modules: LeadModule[];
  templates: LeadTemplate[];
}

const data = raw as unknown as LeadGovernRaw;

export const LEAD_GOVERN_CHECKED_ON = data.checkedOn;
export const LEAD_GOVERN_PILLARS = data.pillars;
export const LEAD_GOVERN_MODULES = [...data.modules].sort(
  (a, b) => a.order - b.order
);
export const LEAD_GOVERN_TEMPLATES = data.templates;
export const LEAD_GOVERN_MODULE_TOTAL = LEAD_GOVERN_MODULES.length;
export const LEAD_GOVERN_TEMPLATE_TOTAL = LEAD_GOVERN_TEMPLATES.length;

/** Backwards-compatible map for legacy /field-guide?topic=... bookmarks. */
export const LEGACY_TOPIC_TO_MODULE: Record<string, string> = {
  "leading-and-governing-ai": "governance-lanes-and-shadow-ai",
  "leading-an-ai-ready-team": "human-impact-and-adoption",
  "before-real-work": "pilot-to-production-gate",
};

export function leadProgressKey(moduleId: string): string {
  return `lead:${moduleId}`;
}

export function pillarForModule(moduleId: string): LeadPillar {
  const mod = LEAD_GOVERN_MODULES.find((m) => m.id === moduleId);
  return (
    LEAD_GOVERN_PILLARS.find((p) => p.id === mod?.pillarId) ??
    LEAD_GOVERN_PILLARS[0]
  );
}

export function modulesInPillar(pillarId: string): LeadModule[] {
  return LEAD_GOVERN_MODULES.filter((m) => m.pillarId === pillarId);
}

export function templateForModule(moduleId: string): LeadTemplate | undefined {
  const mod = LEAD_GOVERN_MODULES.find((m) => m.id === moduleId);
  if (!mod) return undefined;
  return LEAD_GOVERN_TEMPLATES.find((t) => t.slug === mod.templateSlug);
}

export function buildLeadCoachPrompt(mod: LeadModule): string {
  const partsSummary = mod.frameworkParts
    .map((p) => `- ${p.name}: ${p.text}`)
    .join("\n");
  const contextBlock = `${mod.plain}. ${mod.oneLine}\nKey framework pillars from this module:\n${partsSummary}`;
  return data.coachPreamble
    .replace("{topic}", mod.coachTopic)
    .replace("{context}", contextBlock)
    .replace(
      "{questions}",
      mod.coachQuestions.map((q) => `- ${q}`).join("\n")
    );
}
