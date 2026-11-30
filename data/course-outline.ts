export type CoursePartId = "part-1" | "part-2" | "part-3" | "part-4";

export type CourseScreenKind =
  | "setup-safety"
  | "lesson"
  | "playbook-and-lesson"
  | "building-blocks"
  | "app-artifact-vs-app"
  | "app-where-you-build"
  | "app-vcs-and-lesson"
  | "app-starter-lab"
  | "app-hosting-choice";

export interface CourseScreenDef {
  id: string;
  partId: CoursePartId;
  /** Short label shown in the clickable screen strip (e.g., "1.1 Setup & Safety"). */
  shortLabel: string;
  /** Full screen title for Next/Back buttons and breadcrumbs. */
  title: string;
  kind: CourseScreenKind;
  /** Primary lesson ID in data/learning-paths.json (when screen teaches a guided lesson). */
  lessonId?: string;
  /** Secondary lesson ID (used on Screen 4.7 for Replit vs. Lovable side-by-side switcher). */
  secondaryLessonId?: string;
  /** Optional completion key stored in completedAppSteps for non-lesson concept/lab screens. */
  progressStepKey?: string;
}

export interface CoursePartDef {
  id: CoursePartId;
  number: number;
  shortLabel: string;
  title: string;
  /** Matching LearningPath ID in data/learning-paths.json for story intro & capstone metadata. */
  legacyPathId: string;
  summary: string;
  screens: CourseScreenDef[];
}

export const COURSE_PARTS: CoursePartDef[] = [
  {
    id: "part-1",
    number: 1,
    shortLabel: "Part 1 · Start & Foundations",
    title: "Part 1: Start Safely & Everyday Foundations",
    legacyPathId: "path-foundations",
    summary:
      "Check your setup and data safety, learn Chat vs. Workflow vs. Agent, organize a Project Folder, and ground AI in official policies.",
    screens: [
      {
        id: "setup-safety",
        partId: "part-1",
        shortLabel: "1.1 Setup & Safety",
        title: "Your Tool Setup & Data Safety",
        kind: "setup-safety",
        progressStepKey: "course-setup-safety",
      },
      {
        id: "a-1-agents-explained",
        partId: "part-1",
        shortLabel: "1.2 Chat vs. Agent",
        title: "Chat vs. Workflow vs. Agent",
        kind: "lesson",
        lessonId: "a-1-agents-explained",
      },
      {
        id: "a-2-copilot-notebooks",
        partId: "part-1",
        shortLabel: "1.3 Folder & Playbook",
        title: "Your Project Folder & The 6-Stage Playbook",
        kind: "playbook-and-lesson",
        lessonId: "a-2-copilot-notebooks",
      },
      {
        id: "a-3-notebooks-setup",
        partId: "part-1",
        shortLabel: "1.4 Grounded Policies",
        title: "Lock AI to Official Policies (Grounded Notebook)",
        kind: "lesson",
        lessonId: "a-3-notebooks-setup",
      },
      {
        id: "a-4-ms-learn-chat",
        partId: "part-1",
        shortLabel: "1.5 Editable Pages",
        title: "Move Out of Scrolling Chat Into an Editable Page",
        kind: "lesson",
        lessonId: "a-4-ms-learn-chat",
      },
      {
        id: "a-5-free-copilot",
        partId: "part-1",
        shortLabel: "1.6 Verify & Restart",
        title: "Verify Uploaded Spreadsheets & Save a Restart Note",
        kind: "lesson",
        lessonId: "a-5-free-copilot",
      },
    ],
  },
  {
    id: "part-2",
    number: 2,
    shortLabel: "Part 2 · Everyday Office Work",
    title: "Part 2: Everyday Office Work (Docs, Dashboards & Flyers)",
    legacyPathId: "path-docs-dashboards",
    summary:
      "Prep Cedar Hollow's leadership briefing and front-desk rollout: a cited 1-page job aid, scenario quiz, verified KPI dashboard, reusable data checks, and 5-second flyer.",
    screens: [
      {
        id: "b-1-notebooklm",
        partId: "part-2",
        shortLabel: "2.1 Front-Desk Job Aid",
        title: "Turn a Policy PDF Into a 1-Page Job Aid",
        kind: "lesson",
        lessonId: "b-1-notebooklm",
      },
      {
        id: "b-2-study-agent",
        partId: "part-2",
        shortLabel: "2.2 Scenario Quiz",
        title: "Build a Realistic Staff Scenario Quiz",
        kind: "lesson",
        lessonId: "b-2-study-agent",
      },
      {
        id: "b-3-excel-dashboard",
        partId: "part-2",
        shortLabel: "2.3 KPI Dashboard",
        title: "Prep a Leadership Dashboard & Catch 5 CSV Traps",
        kind: "lesson",
        lessonId: "b-3-excel-dashboard",
      },
      {
        id: "b-4-excel-skills",
        partId: "part-2",
        shortLabel: "2.4 Monthly Checks",
        title: "Save Your Monthly Data-Cleanup Checklist",
        kind: "lesson",
        lessonId: "b-4-excel-skills",
      },
      {
        id: "b-5-canva-poster",
        partId: "part-2",
        shortLabel: "2.5 5-Second Flyer",
        title: "Turn Messy Notes Into a 5-Second Event Flyer",
        kind: "lesson",
        lessonId: "b-5-canva-poster",
      },
    ],
  },
  {
    id: "part-3",
    number: 3,
    shortLabel: "Part 3 · Building Blocks & Skills",
    title: "Part 3: Building Blocks, Multi-Step Workflows & Polishing",
    legacyPathId: "path-cowork-skills",
    summary:
      "Learn Skills, Connectors and MCP, and the Trust Ladder first. Then steer a real multi-step workflow, package a reusable SKILL.md, and polish with the 4-Role AI Council. Every exercise works in a free chat tool; Cowork is optional.",
    screens: [
      {
        id: "building-blocks",
        partId: "part-3",
        shortLabel: "3.1 Building Blocks",
        title: "Modern Building Blocks & The Trust Ladder",
        kind: "building-blocks",
        progressStepKey: "course-building-blocks",
      },
      {
        id: "c-1-skills-vs-mcp",
        partId: "part-3",
        shortLabel: "3.2 Source Audit",
        title: "Audit Sources: Snapshot vs. Live App Keycard",
        kind: "lesson",
        lessonId: "c-1-skills-vs-mcp",
      },
      {
        id: "c-2-copilot-cowork",
        partId: "part-3",
        shortLabel: "3.3 Plan-Before-Build",
        title: "Set the Scene, Brainstorm & Plan-Before-Build",
        kind: "lesson",
        lessonId: "c-2-copilot-cowork",
      },
      {
        id: "c-3-build-skill-md",
        partId: "part-3",
        shortLabel: "3.4 Package SKILL.md",
        title: "Package What Worked Into a Reusable SKILL.md",
        kind: "lesson",
        lessonId: "c-3-build-skill-md",
      },
      {
        id: "c-4-claude-cowork",
        partId: "part-3",
        shortLabel: "3.5 AI Council Polish",
        title: "Polish With the 4-Role AI Council",
        kind: "lesson",
        lessonId: "c-4-claude-cowork",
      },
      {
        id: "c-5-effective-agents",
        partId: "part-3",
        shortLabel: "3.6 Right-Size Setup",
        title: "Right-Size Your Setup: When Simple Beats Complex",
        kind: "lesson",
        lessonId: "c-5-effective-agents",
      },
    ],
  },
  {
    id: "part-4",
    number: 4,
    shortLabel: "Part 4 · Build an App",
    title: "Part 4: Build Your First Real App",
    legacyPathId: "path-next-level-app",
    summary:
      "Start inside Gemini, Claude, or ChatGPT, understand workplace IT realities and version control (Git, GitHub, Azure DevOps), preview two starter apps, and optionally practice hosting.",
    screens: [
      {
        id: "artifact-vs-app",
        partId: "part-4",
        shortLabel: "4.1 Artifact vs. App",
        title: "Artifact vs. Real App: What Changes?",
        kind: "app-artifact-vs-app",
        progressStepKey: "artifact-vs-app",
      },
      {
        id: "local-vs-cloud",
        partId: "part-4",
        shortLabel: "4.2 Where You Build",
        title: "Where You Build & Workplace IT Reality",
        kind: "app-where-you-build",
        progressStepKey: "local-vs-cloud",
      },
      {
        id: "example-apps",
        partId: "part-4",
        shortLabel: "4.3 Starter App Preview",
        title: "Preview Two Starter Apps & Their Files",
        kind: "app-starter-lab",
        progressStepKey: "example-apps",
      },
      {
        id: "safety-gear",
        partId: "part-4",
        shortLabel: "4.4 Git, Azure DevOps & Folders",
        title: "Version Control, GitHub, Azure DevOps & App Folders",
        kind: "app-vcs-and-lesson",
        lessonId: "d-3-cursor-noncoders",
        progressStepKey: "safety-gear",
      },
      {
        id: "d-1-copilot-apps",
        partId: "part-4",
        shortLabel: "4.5 1-Page App Plan",
        title: "Have the Scoping Conversation (1-Page App Plan)",
        kind: "lesson",
        lessonId: "d-1-copilot-apps",
      },
      {
        id: "d-2-primary-tool-build",
        partId: "part-4",
        shortLabel: "4.6 First Prototype",
        title: "Build Your First Prototype in Gemini, Claude, or ChatGPT",
        kind: "lesson",
        lessonId: "d-2-primary-tool-build",
      },
      {
        id: "hosting-practice",
        partId: "part-4",
        shortLabel: "4.7 Optional: Replit / Lovable",
        title: "Optional Hosting Practice: Set Up Replit or Lovable",
        kind: "app-hosting-choice",
        lessonId: "d-10-replit-setup",
        secondaryLessonId: "d-2-lovable-build",
      },
      {
        id: "d-4-git-checkpoints",
        partId: "part-4",
        shortLabel: "4.8 Save Points & Undo",
        title: "Save Points & Undo Before Any Big AI Edit",
        kind: "lesson",
        lessonId: "d-4-git-checkpoints",
      },
      {
        id: "d-5-supabase-data",
        partId: "part-4",
        shortLabel: "4.9 Where Data Lives",
        title: "Where Does Data Live? Browser vs. Lists vs. Database",
        kind: "lesson",
        lessonId: "d-5-supabase-data",
      },
      {
        id: "d-6-vibe-security",
        partId: "part-4",
        shortLabel: "4.10 Safety Check",
        title: "Safety & Security Check Before Sharing",
        kind: "lesson",
        lessonId: "d-6-vibe-security",
      },
      {
        id: "d-7-debugging-ai",
        partId: "part-4",
        shortLabel: "4.11 Fix Errors",
        title: "Fix Errors Step by Step (Browser Console)",
        kind: "lesson",
        lessonId: "d-7-debugging-ai",
      },
      {
        id: "d-8-deploy-vercel",
        partId: "part-4",
        shortLabel: "4.12 Practice Hosting",
        title: "Publish a Personal Practice Link & Workplace IT Hosting",
        kind: "lesson",
        lessonId: "d-8-deploy-vercel",
      },
      {
        id: "d-9-automate-instead",
        partId: "part-4",
        shortLabel: "4.13 Automate Instead",
        title: "Know When a 3-Step Automation Beats a Custom App",
        kind: "lesson",
        lessonId: "d-9-automate-instead",
      },
    ],
  },
];

export const ALL_COURSE_SCREENS: CourseScreenDef[] = COURSE_PARTS.flatMap(
  (p) => p.screens
);

/** Resolves any current or legacy URL param/hash to a valid CourseScreenDef. */
export function resolveCourseScreen(opts: {
  part?: string | null;
  screen?: string | null;
  path?: string | null;
  lesson?: string | null;
  hash?: string | null;
}): CourseScreenDef {
  const { part, screen, path, lesson, hash } = opts;

  // 1. Direct screen ID or legacy lesson hash (#lesson-...)
  const hashLesson =
    hash && hash.startsWith("lesson-") ? hash.slice("lesson-".length) : null;
  const candidateId = screen || lesson || hashLesson;
  if (candidateId) {
    const exact = ALL_COURSE_SCREENS.find(
      (s) =>
        s.id === candidateId ||
        s.lessonId === candidateId ||
        s.secondaryLessonId === candidateId
    );
    if (exact) return exact;
    // Legacy /build-an-app?step=videos -> jump to Part 4 screen 4.7 hosting / videos
    if (candidateId === "videos") {
      return (
        ALL_COURSE_SCREENS.find((s) => s.id === "hosting-practice") ??
        ALL_COURSE_SCREENS[0]
      );
    }
  }

  // 2. Part number ("1"-"4") or part ID ("part-1"-"part-4")
  if (part) {
    const normalized = part.startsWith("part-") ? part : `part-${part}`;
    const matchedPart = COURSE_PARTS.find((p) => p.id === normalized);
    if (matchedPart) return matchedPart.screens[0];
  }

  // 3. Legacy ?path=path-foundations etc.
  if (path) {
    const matchedPart = COURSE_PARTS.find((p) => p.legacyPathId === path);
    if (matchedPart) return matchedPart.screens[0];
  }

  return COURSE_PARTS[0].screens[0];
}

/** A screen counts as done when its lesson (either option on the optional hosting screen) or its concept step is checked off. */
export function isCourseScreenDone(
  screen: CourseScreenDef,
  completedLessonIds: string[],
  completedAppSteps: string[]
): boolean {
  if (screen.lessonId || screen.secondaryLessonId) {
    return Boolean(
      (screen.lessonId && completedLessonIds.includes(screen.lessonId)) ||
        (screen.secondaryLessonId &&
          completedLessonIds.includes(screen.secondaryLessonId))
    );
  }
  return screen.progressStepKey
    ? completedAppSteps.includes(screen.progressStepKey)
    : false;
}

/** Screens that carry a hands-on lesson. The Replit / Lovable pair counts once. */
export const COURSE_LESSON_SCREENS: CourseScreenDef[] =
  ALL_COURSE_SCREENS.filter((s) => s.lessonId);

export const COURSE_LESSON_TOTAL = COURSE_LESSON_SCREENS.length;

export function countCourseLessonsDone(completedLessonIds: string[]): number {
  return COURSE_LESSON_SCREENS.filter((s) =>
    isCourseScreenDone(s, completedLessonIds, [])
  ).length;
}
