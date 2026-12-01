import raw from "./build-bigger-projects.json";
import { createSection, type SectionRaw } from "@/lib/guidedSection";

/**
 * "Build Bigger Projects": the bridge from chat tools to agent tools that work
 * in a folder on the learner's own computer (Claude Code, Codex, Antigravity).
 * Content lives in data/build-bigger-projects.json.
 * Internal working name: the Bridge (see docs/BRIDGE_OUTLINE.md).
 */
export const BRIDGE_ROUTE = "/build-bigger-projects";

export const BRIDGE_SECTION = createSection(raw as unknown as SectionRaw, {
  route: BRIDGE_ROUTE,
  progressPrefix: "bridge",
  title: "Build Bigger Projects",
  eyebrow: "After Put AI to Work · On Your Own Computer",
  unitWord: null,
  welcome: {
    heading: "Step out of the chat window: build real projects inside your own folder",
    hero: {
      src: "/images/bridge-hero.webp",
      alt: "An illustrated home desk with a laptop, an open folder of files beside it, and a finished report page.",
    },
    points: [
      {
        lead: "Your own computer, Green data only.",
        text: "These tools create, change, and delete real files. Practice at home, in a new folder, using only made-up or public practice files from this site.",
      },
      {
        lead: "Don't install on a work computer without IT approval.",
        text: "Installing software and pointing AI at work files are both decisions for your IT team.",
      },
      {
        lead: "You already know most of this.",
        text: "Your Orchestrator, Manager, and Director habits (briefs, plans, gates, saved checklists, and quality checks) all carry over. Only the names change.",
      },
    ],
  },
  workedTitle: "See a worked example",
  workedPromptLabel: "Example prompt (for the practice folder)",
  briefIntro:
    "Instead of rigid numbered steps, you get a clear goal and a picture of what finished looks like. When a menu or button is hard to find, ask the tool itself where it is, or use the Coach prompt below in a separate chat window.",
  coachIntro:
    "Paste this into your ordinary chat AI (Copilot, ChatGPT, Claude, or Gemini) to coach you from the side while you work in your agent tool. Do not paste it into the agent tool editing your folder.",
  departmentsTitle: "Project ideas by department",
  comingIntro: "More units are being written.",
  whatNext: {
    heading: "What comes after this",
    text: "The Field Guide translates the big industry concepts you will hear next, including orchestrators, directors, fleets, swarms, and multi-model workbenches. Each page ends with a prompt that lets your own AI teach you the rest.",
    href: "/field-guide",
    linkLabel: "Open the Field Guide",
  },
});

export const BRIDGE_SCREEN_TOTAL = BRIDGE_SECTION.screenTotal;
