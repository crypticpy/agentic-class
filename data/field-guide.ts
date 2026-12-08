import raw from "./field-guide.json";

/**
 * "The Field Guide": the theory-first stage after Build Bigger Projects.
 * It explains ideas and tools and hands the learner a "teach me" prompt.
 * It does not give step-by-step instructions. Content lives in
 * data/field-guide.json. See docs/FIELD_GUIDE_OUTLINE.md.
 */
export const GUIDE_ROUTE = "/field-guide";

export interface GuideTool {
  name: string;
  maker: string;
  what: string;
  needs: string;
  url: string;
  verified: boolean;
}

export interface GuideEntry {
  id: string;
  title: string;
  /** Buzzword translation, e.g. "Orchestrator = Project Manager". */
  plain: string;
  oneLine: string;
  minutes: number;
  image?: { src: string; alt: string };
  explain: string[];
  /** The idea broken into named parts, shown as a simple diagram. */
  parts: { name: string; text: string }[];
  partsTitle: string;
  example: { title: string; text: string[] };
  reachFor: string[];
  leaveIt: string[];
  tools?: GuideTool[];
  toolsNote?: string;
  teachTopic: string;
  teachQuestions: string[];
  askYourself: string[];
  related: { label: string; href: string }[];
}

export interface GuideChapter {
  id: string;
  title: string;
  summary: string;
  entries: GuideEntry[];
}

interface GuideRaw {
  checkedOn: string;
  teachPreamble: string;
  chapters: GuideChapter[];
}

const guide = raw as unknown as GuideRaw;

/**
 * Reading order: foundations first, then judgment and learning habits,
 * then the optional developer tools chapter last. Chapters not listed
 * here keep their JSON order after the listed ones.
 */
const CHAPTER_ORDER = ["ideas", "judgment", "learning", "tools"];

/** The chapter learners may skip (developer and multi-agent tools). */
export const OPTIONAL_CHAPTER_ID = "tools";

function chapterRank(id: string): number {
  const rank = CHAPTER_ORDER.indexOf(id);
  return rank === -1 ? CHAPTER_ORDER.length : rank;
}

export const GUIDE_CHECKED_ON = guide.checkedOn;
export const GUIDE_CHAPTERS = [...guide.chapters].sort(
  (a, b) => chapterRank(a.id) - chapterRank(b.id)
);
export const GUIDE_ENTRIES = GUIDE_CHAPTERS.flatMap((c) => c.entries);
export const GUIDE_ENTRY_TOTAL = GUIDE_ENTRIES.length;

export function guideProgressKey(entryId: string): string {
  return `guide:${entryId}`;
}

export function chapterForEntry(entryId: string): GuideChapter {
  return (
    GUIDE_CHAPTERS.find((c) => c.entries.some((e) => e.id === entryId)) ??
    GUIDE_CHAPTERS[0]
  );
}

export function buildTeachPrompt(entry: GuideEntry): string {
  const partsSummary = entry.parts
    .map((p) => `- ${p.name}: ${p.text}`)
    .join("\n");
  const contextBlock = `${entry.plain}. ${entry.oneLine}\nKey pillars from this page:\n${partsSummary}`;
  return guide.teachPreamble
    .replace("{topic}", entry.teachTopic)
    .replace("{context}", contextBlock)
    .replace(
      "{questions}",
      entry.teachQuestions.map((q) => `- ${q}`).join("\n")
    );
}
