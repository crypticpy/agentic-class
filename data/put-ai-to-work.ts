import raw from "./put-ai-to-work.json";
import { createSection, type SectionRaw } from "@/lib/guidedSection";

/**
 * "Put AI to Work": the section that follows the 4-part course.
 * Content lives in data/put-ai-to-work.json.
 * Internal working name: Activation (see docs/ACTIVATION_OUTLINE.md).
 */
export const WORK_ROUTE = "/put-ai-to-work";

export const WORK_SECTION = createSection(raw as unknown as SectionRaw, {
  route: WORK_ROUTE,
  progressPrefix: "work",
  title: "Put AI to Work",
  eyebrow: "After the Course · Growing From Client to Director",
  unitWord: "Level",
  welcome: {
    heading: "Take the next step: put AI to work like a real teammate",
    hero: {
      src: "/images/work-hero.webp",
      alt: "An illustrated desk where one folder of papers flows along arrows into a row of finished reports.",
    },
    points: [
      {
        lead: "Same tool, bigger role.",
        text: "Levels 1 to 3 work right inside the AI tool you already use. As you reach Levels 4 and 5, you can pair different models or tools for their strengths, and every screen includes a by-hand option if your account lacks a feature.",
      },
      {
        lead: "Fewer instructions, on purpose.",
        text: "Each screen shows one worked example, then hands you a goal for your own job. A coach prompt is there whenever you want step-by-step help.",
      },
      {
        lead: "The same safety rules.",
        text: "Stick to Green data only (made-up or public information). Ask your IT team before connecting any work system, and review everything before it leaves your desk.",
      },
    ],
  },
  workedTitle: "See a worked example",
  workedPromptLabel: "Example prompt (run with the Cedar Hollow practice files)",
  briefIntro:
    "Instead of rigid numbered steps, you get a clear goal and a picture of what finished looks like. Want step-by-step guidance? Copy the Coach prompt right below and your AI will walk you through one piece at a time.",
  departmentsTitle: "In your department",
  comingIntro:
    "More units are being written. They continue from where this one stops.",
  whatNext: {
    heading: "Ready for bigger projects?",
    text: "Build Bigger Projects takes these Orchestrator, Manager, and Director habits out of the chat window and into tools such as Claude Code, Codex, and Antigravity, on your own computer, with made-up data.",
    href: "/build-bigger-projects",
    linkLabel: "Open Build Bigger Projects",
  },
});

export const WORK_SCREEN_TOTAL = WORK_SECTION.screenTotal;
