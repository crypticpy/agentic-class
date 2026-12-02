import raw from "./put-ai-to-work.json";
import { createSection, type SectionRaw } from "@/lib/guidedSection";

/**
 * "Advanced Workflows" (route kept at /put-ai-to-work for bookmark stability):
 * five outcome-based workflow levels after the 3-Part Core Course.
 */
export const WORK_ROUTE = "/put-ai-to-work";

export const WORK_SECTION = createSection(raw as unknown as SectionRaw, {
  route: WORK_ROUTE,
  progressPrefix: "work",
  title: "Advanced Workflows",
  eyebrow: "Build & Automate · Five Outcome-Based Levels",
  unitWord: "Level",
  welcome: {
    heading:
      "Move beyond single prompts: build repeatable, multi-step workflows",
    hero: {
      src: "/images/work-hero.webp",
      alt: "An illustrated desk where one folder of papers flows along arrows into a row of finished reports.",
    },
    points: [
      {
        lead: "Same everyday AI tools, bigger outcomes.",
        text: "Levels 1 to 3 work right inside the approved chat tool you already use. In Levels 4 and 5, you design standing weekly routines and multi-model workflows, with a by-hand option whenever an account lacks a feature.",
      },
      {
        lead: "Fewer rigid steps, on purpose.",
        text: "Each screen shows one worked example, then gives you an outcome brief for your own job. Copy the self-contained Coach prompt whenever you want step-by-step guidance.",
      },
      {
        lead: "The same data-safety rules.",
        text: "Practice with Green data only (made-up or public information). Check with IT before connecting live work systems, and verify every output before sharing it.",
      },
    ],
  },
  workedTitle: "See a worked example",
  workedPromptLabel:
    "Example prompt (run with the Cedar Hollow practice files)",
  briefIntro:
    "Instead of rigid numbered steps, you get a clear outcome and a picture of what finished looks like. Want step-by-step guidance? Copy the Coach prompt right below and your AI will walk you through one piece at a time.",
  departmentsTitle: "In your department",
  comingIntro:
    "More units are being written. They continue from where this one stops.",
  whatNext: {
    heading: "Choose what fits your next step",
    text: "Apply your Operating Plan directly to real work with our Practical Toolkit, prototype an interactive browser tool in Build a Starter App, explore Lead & Govern AI for team and IT rollouts, or test Folder-Based AI Tools on a personal computer.",
    href: "/build-an-app",
    linkLabel: "Prototype in Build a Starter App",
  },
});

export const WORK_SCREEN_TOTAL = WORK_SECTION.screenTotal;
