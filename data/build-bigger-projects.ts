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
    heading: "For people who want AI to build something larger than a chat can hold",
    hero: {
      src: "/images/bridge-hero.webp",
      alt: "An illustrated home desk with a laptop, an open folder of files beside it, and a finished report page.",
    },
    points: [
      {
        lead: "Your own computer, made-up data.",
        text: "These tools create, change and delete real files. Practice at home, in a new folder, with the practice files from this site.",
      },
      {
        lead: "Not on a work computer without a yes from IT.",
        text: "Installing software and pointing AI at work files are both decisions for your IT team.",
      },
      {
        lead: "You already know most of this.",
        text: "Briefs, plans, gates, saved checklists and checking the work all carry over. Only the names change.",
      },
    ],
  },
  workedTitle: "Watch it once",
  workedPromptLabel: "The prompt",
  briefIntro:
    "There are no numbered steps here. You have a goal and a picture of what finished looks like. When a menu or button is hard to find, ask the tool itself where it is.",
  departmentsTitle: "Project ideas by department",
  comingIntro: "More units are being written.",
  whatNext: {
    heading: "What comes after this",
    text: "The Field Guide explains the bigger ideas, such as sub-agents, orchestration and fleets, and the tools built around them. There are no steps to follow. Each page ends with a prompt that has your AI teach you the rest.",
    href: "/field-guide",
    linkLabel: "Open the Field Guide",
  },
});

export const BRIDGE_SCREEN_TOTAL = BRIDGE_SECTION.screenTotal;
