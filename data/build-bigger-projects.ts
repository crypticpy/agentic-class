import raw from "./build-bigger-projects.json";
import { createSection, type SectionRaw } from "@/lib/guidedSection";

/**
 * "Folder-Based AI Tools" (route kept at /build-bigger-projects for bookmark stability):
 * using desktop/folder agent tools (Claude Code, Codex, Antigravity) on a personal computer.
 */
export const BRIDGE_ROUTE = "/build-bigger-projects";

export const BRIDGE_SECTION = createSection(raw as unknown as SectionRaw, {
  route: BRIDGE_ROUTE,
  progressPrefix: "bridge",
  title: "Folder-Based AI Tools",
  eyebrow: "Build & Automate · On a Personal Computer",
  unitWord: null,
  welcome: {
    heading:
      "Step out of the chat window: build multi-file projects inside a folder",
    hero: {
      src: "/images/bridge-hero.webp",
      alt: "An illustrated home desk with a laptop, an open folder of files beside it, and a finished report page.",
    },
    points: [
      {
        lead: "Personal computer, Green data only.",
        text: "These tools create, edit, and delete real files on disk. Practice on a personal machine, in a dedicated folder, using only made-up or public sample files.",
      },
      {
        lead: "Never install on a work computer without IT approval.",
        text: "Installing local agent tools and pointing AI at workplace folders are decisions that require IT security review.",
      },
      {
        lead: "Your workflow habits carry straight over.",
        text: "Scoped briefs, plans, approval gates, reusable checklists, and verification checks work the exact same way here. Only the interface changes.",
      },
    ],
  },
  workedTitle: "See a worked example",
  workedPromptLabel: "Example prompt (for the practice folder)",
  briefIntro:
    "Instead of rigid numbered steps, you get a clear outcome and a picture of what finished looks like. When a menu or button is hard to find, ask the tool itself where it is, or paste the Coach prompt below into a separate chat window.",
  coachIntro:
    "Paste this into your ordinary chat AI (Copilot, ChatGPT, Claude, or Gemini) to coach you from the side while you work in your folder tool. Do not paste it into the agent editing your folder.",
  departmentsTitle: "Project ideas by department",
  comingIntro: "More units are being written.",
  whatNext: {
    heading: "Leading or governing AI rollouts next?",
    text: "Lead & Govern AI covers practical team leadership, public-sector and IT governance lanes, vendor review checklists, and plain-language mental models for modern AI systems.",
    href: "/field-guide",
    linkLabel: "Open Lead & Govern AI",
  },
});

export const BRIDGE_SCREEN_TOTAL = BRIDGE_SECTION.screenTotal;
