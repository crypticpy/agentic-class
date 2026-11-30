export interface RecipeStoryIntro {
  scenario: string;
  whyThisBeatsPlainChat: string;
  whyPolishMatters: string;
}

export const RECIPE_STORIES: Record<string, RecipeStoryIntro> = {
  "mini-app": {
    scenario:
      "At Cedar Hollow Parks & Recreation, the shared equipment checkout spreadsheet keeps getting overwritten every week. Before opening any app tool, you set the scene with a short sample, brainstorm and lock a 3-screen plan, build a clickable prototype in your primary AI tool, and run a quick Polish check.",
    whyThisBeatsPlainChat:
      "Typing 'build me a checkout app' in a blank chat creates unwanted logins and messy screens. Having a 2-minute scoping conversation first keeps version 1 small, clear, and easy to show leadership or City IT.",
    whyPolishMatters:
      "Polishing your plan or prototype with the AI Council helps you see around corners—catching missing fields, confusing button labels, or data-privacy snags from a front-desk clerk's and IT reviewer's perspective. Repeat this Polish step anytime you want to level up a finished draft.",
  },
  dashboard: {
    scenario:
      "Your director at Cedar Hollow needs a 5-minute attendance and revenue snapshot for Monday's leadership meeting—not a 15-chart wall. You clean up the export first, talk through who is in the room so AI picks 3–5 focused KPIs with exact Excel formulas, verify one grand total by hand, and polish the executive takeaway.",
    whyThisBeatsPlainChat:
      "Pasting a raw CSV into plain chat and asking for a dashboard often double-counts subtotal rows or skips text-formatted numbers. Setting up a clean table and asking for verifiable Excel formulas keeps every figure trustworthy.",
    whyPolishMatters:
      "Running a Polish pass with Strategy Critic lets you read your own dashboard summary through your director's eyes—putting the main decision in the first paragraph and flagging any numbers that need context. You can repeat this pass before any big meeting.",
  },
  training: {
    scenario:
      "New front-desk staff at Cedar Hollow need a clear 1-page job aid and realistic practice quiz based on the official Facility Booking Policy—without misquoting a single refund or safety rule. You ground AI in the exact PDF first, build the handout and scenarios, and polish for scannability.",
    whyThisBeatsPlainChat:
      "Open chat blends your policy with general internet memory and can quietly invent procedures. Locking AI to your exact PDF ensures every step cites a real policy section and flags unclear lines instead of guessing.",
    whyPolishMatters:
      "A quick Polish pass with Design & Story Critic trims walls of text so busy front-desk staff can actually scan the sheet while a resident is standing at the counter—and you can repeat the pass when turning the handout into training slides.",
  },
  "event-flyer": {
    scenario:
      "A colleague at Cedar Hollow emailed a messy paragraph of notes for an upcoming staff Lunch & Learn and needs a clean 8.5×11 flyer by tomorrow. Instead of opening a design tool cold, you verify the 5 fast facts, brainstorm 3 punchy headline angles with AI, build the layout, and polish for a 5-second hallway glance.",
    whyThisBeatsPlainChat:
      "Asking a design tool cold to 'make a poster' produces crowded text, awkward hierarchy, and misspelled dates. Settling the exact facts and headline wording in a quick chat conversation first makes the visual layout clean immediately.",
    whyPolishMatters:
      "Polishing your flyer wording with Design & Story Critic helps you see it like someone walking past a break-room bulletin board—cutting extra words so the headline, date, time, and RSVP stand out in five seconds.",
  },
};

export interface RecipeWalkthroughStep {
  stepNumber: number;
  title: string;
  whatThisMeans: string;
  howToDoIt: string[];
  whatYouShouldSee: string;
  showPracticeFiles?: boolean;
  showSkillPrompt?: boolean;
  showWorkedExample?: boolean;
  showCompanionSkills?: boolean;
  showSafetyAndFixes?: boolean;
  quickTip?: string;
}

export const RECIPE_WALKTHROUGHS: Record<string, RecipeWalkthroughStep[]> = {
  "mini-app": [
    {
      stepNumber: 1,
      title: "Prepare a clean, safe sample of your sheet",
      whatThisMeans:
        "You do not want to upload a real work spreadsheet full of employee names, emails, or ID numbers into an app builder. A 'clean scrubbed sample' just means 5 to 10 fake rows that keep the same column headers so AI understands your layout.",
      howToDoIt: [
        "Open your tracking spreadsheet (or download our ready-made 40-row Equipment Checkout CSV below so you can practice right away).",
        "Copy the top header row and 5 to 10 rows into a new blank sheet.",
        "Replace real names, emails, or account numbers with fake placeholders like 'Alex M.' or 'Item-01', then save as a CSV or copy the rows.",
      ],
      whatYouShouldSee:
        "A tiny, safe table with clear column names (like Item, Status, Borrower, Due Date) and zero private work data.",
      showPracticeFiles: true,
      quickTip:
        "If you don't have a spreadsheet handy, just download the practice CSV below and use the first 8 rows.",
    },
    {
      stepNumber: 2,
      title: "Turn your rows into a plain-English app plan",
      whatThisMeans:
        "If you open an app builder cold and type 'make me a tracker', it guesses wildly and adds logins or extra tabs you never asked for. Running the Mini-App Spec prompt first gives you a clear 1-page blueprint to hand the builder.",
      howToDoIt: [
        "Click 'Copy Mini-App Spec Prompt' below.",
        "Open Microsoft Copilot Chat, ChatGPT, Claude, or Gemini and paste the prompt.",
        "At the bottom where it says '[Paste your notes...]', paste your 5 to 10 sample rows and add one sentence about who enters data vs. who reviews it.",
      ],
      whatYouShouldSee:
        "A short spec listing 3 simple screens, your exact form fields, a 'Leave out for v1' list, and a ready-to-paste starter prompt at the bottom.",
      showSkillPrompt: true,
      quickTip:
        "Read the 'Out of Scope for v1' section closely. Crossing off extra features now saves headaches later.",
    },
    {
      stepNumber: 3,
      title: "Compare with a real example, then build your first prototype",
      whatThisMeans:
        "You do not need to start in a separate developer tool like Lovable or Replit. Look at our worked example below first, then paste your starter prompt into the AI tool you already use—Gemini Canvas, Claude (Artifacts or Claude Code), ChatGPT (previews or Codex), or Microsoft Copilot Studio if IT provides it.",
      howToDoIt: [
        "Open the finished sample spec below and check that your version lists clear fields and 3 or fewer screens.",
        "If you use Claude Code, ChatGPT Codex, Copilot Cowork, or Antigravity, paste the Plan-Before-Build prompt first so the tool asks clarifying questions before creating files.",
        "Paste your starter build prompt—with made-up (Green) sample data only—into Gemini (turn on Canvas to build right in the main panel), Claude (Artifacts or Claude Code), ChatGPT (previews or Codex), or Copilot Studio / Power Apps if your agency gives you access. Explore Replit or Lovable on your own later when you want to practice hosting a live link.",
      ],
      whatYouShouldSee:
        "A clickable 3-screen prototype you can test with made-up entries, without extra login screens you didn't ask for.",
      showWorkedExample: true,
      showCompanionSkills: true,
    },
    {
      stepNumber: 4,
      title: "Test with sample rows and run the safety check",
      whatThisMeans:
        "Prototypes often look finished before real storage or permissions are hooked up, and centralized City IT usually cannot adopt an outside prototype as-is. Take two minutes to test refreshing the page, confirm zero real staff or resident data appears, and decide whether to use this as a visual spec for IT or explore hosting on your own in Track 2.",
      howToDoIt: [
        "Add one made-up item, refresh the browser tab, and check whether your entry stayed saved.",
        "Confirm zero real employee details, passwords, or confidential records appear anywhere in the prototype.",
        "If anything broke or disappeared on refresh, expand the 'When it goes wrong' fixes below—and talk with City IT before putting real work records into any app.",
      ],
      whatYouShouldSee:
        "A working practice prototype you understand end-to-end, ready to demonstrate your idea to leadership or IT—or to take further on your own in Track 2 (Build an App).",
      showSafetyAndFixes: true,
    },
  ],

  dashboard: [
    {
      stepNumber: 1,
      title: "Check your export before asking AI for numbers",
      whatThisMeans:
        "Most dashboard errors happen because the raw CSV has blank lines, subtotal rows mixed into the data, or dates formatted two different ways. Spend two minutes checking your export (or grab our practice CSV with 5 planted issues).",
      howToDoIt: [
        "Download the Monthly Program Metrics practice CSV below (plus the Answer Key to check yourself later), or open your own non-sensitive export.",
        "Scan the sheet for 'Total' or subtotal rows (delete them so they don't get double-counted), rows that appear twice, blank cells, numbers stored as text, and months written different ways or missing. Note each one; don't let AI fill gaps by guessing.",
        "Copy just the column headers and 5 sample rows (with no personal names or IDs) to paste into chat. Using our made-up practice file? Upload or paste the whole sheet.",
      ],
      whatYouShouldSee:
        "One clean table where every row is a single record and every column has one clear header.",
      showPracticeFiles: true,
      quickTip:
        "Using Excel with Copilot? Click inside your data, pick Home > Format as Table, and save to OneDrive or SharePoint first.",
    },
    {
      stepNumber: 2,
      title: "Pick 3 to 5 metrics and get exact formulas",
      whatThisMeans:
        "A good dashboard answers 3 to 5 clear questions instead of cramming 15 charts onto one page. The Dashboard KPI Builder prompt audits your columns and writes the exact Excel formulas for you to check.",
      howToDoIt: [
        "Click 'Copy Dashboard KPI Builder Prompt' below.",
        "Paste it into Copilot Chat, ChatGPT, Claude, or Gemini along with your column headers and 5 sample rows.",
        "Tell the AI who reads this report (for example, 'my director in a 5-minute Monday meeting').",
      ],
      whatYouShouldSee:
        "A short data-cleanup list, 3 to 5 focused KPIs with exact Excel formulas (like SUMIFS or COUNTIFS), and a simple 3-row layout plan.",
      showSkillPrompt: true,
    },
    {
      stepNumber: 3,
      title: "Build the charts and check the totals by hand",
      whatThisMeans:
        "Never skip manual verification. AI can sound completely confident while summing a text column or missing 10 rows. Build the formulas in Excel and match one grand total against the raw tab before writing any commentary.",
      howToDoIt: [
        "Open our worked KPI example below to see what clean formulas and layout notes look like.",
        "Paste the formulas into Excel (or let Excel Copilot build the table and charts) and check one plain =SUM() against the raw data tab.",
        "Once the numbers match, fill in the 4-sentence executive summary and optionally run Strategy Critic so the main takeaway sits in the first paragraph.",
      ],
      whatYouShouldSee:
        "A 1-screen dashboard whose headline numbers match your source sheet to the exact dollar or count.",
      showWorkedExample: true,
      showCompanionSkills: true,
    },
    {
      stepNumber: 4,
      title: "Double-check formulas and common Excel snags",
      whatThisMeans:
        "Before sending the dashboard out, verify date ranges (make sure partial months are clearly labeled) and check the troubleshooting notes if any column didn't sum properly.",
      howToDoIt: [
        "Confirm the row count and grand totals match your cleaned data: the original export minus any duplicates you removed. For the practice file, compare with the Answer Key.",
        "Check that no numeric columns were stored as text (use Excel's 'Convert to Number' if a sum looks too low).",
        "If you'll build this same dashboard next month, save your rules using the Skill Packager.",
      ],
      whatYouShouldSee:
        "A trustworthy dashboard and short written takeaway you can stand behind in a leadership meeting.",
      showSafetyAndFixes: true,
    },
  ],

  training: [
    {
      stepNumber: 1,
      title: "Put your approved policy into a grounded notebook",
      whatThisMeans:
        "Regular open chat pulls from general internet memory and can accidentally invent policy steps. A 'grounded workspace' like Copilot Workspaces (formerly Notebooks) or Gemini Notebook (formerly NotebookLM) locks AI to the exact PDF you upload.",
      howToDoIt: [
        "Gather the single current, approved version of your SOP or policy PDF (or download our Facility Booking Policy practice PDF below).",
        "Open Copilot Workspaces (for internal Yellow docs) or Gemini Notebook (for public Green policies) and create a new notebook. On ChatGPT or Claude, create a Project, add the file, and add the instruction 'Answer only from this file and quote the section.'",
        "Upload only the current policy file (for practice, the Facility Booking Policy) so older versions or other documents don't get mixed in.",
      ],
      whatYouShouldSee:
        "A dedicated notebook showing your exact source document in the sources panel, ready to answer with section citations.",
      showPracticeFiles: true,
      quickTip:
        "Make sure your PDF has selectable text. If it's a scanned photo of paper, AI may miss sections.",
    },
    {
      stepNumber: 2,
      title: "Generate a 1-page job aid and quiz strictly from the source",
      whatThisMeans:
        "Instead of asking 'make a training', the Training & SOP Packager prompt forces AI to cite the exact policy section for every step and flag anything unclear as [Needs Clarification] instead of guessing.",
      howToDoIt: [
        "Click 'Copy Training SOP Packager Prompt' below.",
        "Paste it into your grounded notebook and add one line about who the training is for (for example, 'new front-desk staff in week one').",
        "Ask for the 1-page quick-reference card first, then the 5-question scenario quiz.",
      ],
      whatYouShouldSee:
        "A scannable numbered checklist citing real section numbers, plus realistic workplace scenario questions and an answer key.",
      showSkillPrompt: true,
    },
    {
      stepNumber: 3,
      title: "Compare with a worked job aid and trim clutter",
      whatThisMeans:
        "Look at our sample quick-reference card below to check length and readability. If you're also turning the outline into slides (in PowerPoint or Gamma), run Design & Story Critic to keep one clear idea per slide.",
      howToDoIt: [
        "Open the worked Quick-Reference Card example below and compare formatting and citation style.",
        "Click 3 to 5 citations in your notebook to verify they point to the right paragraphs in the policy.",
        "Optional: paste your slide outline into the Design & Story Critic prompt to trim walls of text.",
      ],
      whatYouShouldSee:
        "Clean, plain-language handouts that busy staff can actually scan during a real task.",
      showWorkedExample: true,
      showCompanionSkills: true,
    },
    {
      stepNumber: 4,
      title: "Get a quick subject-matter sign-off",
      whatThisMeans:
        "AI drafts the structure in minutes, which gives you time to have the policy owner review the tricky spots instead of writing from scratch.",
      howToDoIt: [
        "Check every line marked [Needs Clarification] and send those specific questions to the policy owner.",
        "Confirm no procedural steps were invented outside the official source document.",
        "Review the troubleshooting tips below if citations looked off or quiz questions felt like trivia.",
      ],
      whatYouShouldSee:
        "An accurate, reviewed training pack ready to share with your team.",
      showSafetyAndFixes: true,
    },
  ],

  "event-flyer": [
    {
      stepNumber: 1,
      title: "Write down the 5 fast facts first",
      whatThisMeans:
        "Design tools make messy posters when the wording isn't decided yet. Spend two minutes writing down the exact Who, What, When, Where, and RSVP action (or download our sample Lunch & Learn notes below).",
      howToDoIt: [
        "Jot down: Event name, who it's for, exact date + day of week + time, room or link, and the single action you want people to take.",
        "Or download our 'Lunch & Learn Event Details' text file below to practice with realistic messy notes.",
        "Double-check the date on a real calendar right now (for example, confirm Thursday really falls on that date).",
      ],
      whatYouShouldSee:
        "One short block of verified facts with zero guesswork about times, locations, or registration links.",
      showPracticeFiles: true,
    },
    {
      stepNumber: 2,
      title: "Draft 3 headline options and a 3-tier layout brief",
      whatThisMeans:
        "Instead of typing 'make me a poster' straight into Canva or Designer, the Event Flyer Brief prompt gives you punchy headlines, a clear top-to-bottom visual hierarchy, and a tailored design prompt.",
      howToDoIt: [
        "Click 'Copy Event Flyer Brief Prompt' below.",
        "Paste it into Copilot Chat, ChatGPT, Claude, or Gemini along with your event facts from Step 1.",
        "Pick the one headline that best fits your audience (benefit-first, direct, or warm).",
      ],
      whatYouShouldSee:
        "Three short headline options, a clean Top / Middle / Bottom layout plan, a ready-to-paste image/layout prompt, and alt-text for email sharing.",
      showSkillPrompt: true,
    },
    {
      stepNumber: 3,
      title: "Build the flyer and run the 5-second glance test",
      whatThisMeans:
        "Take your chosen wording into Canva, Microsoft Designer, Copilot Create, or Adobe Express. Keep generous white space so someone walking past a hallway bulletin board gets the point in five seconds.",
      howToDoIt: [
        "Peek at the finished Flyer Brief example below to see how concise the copy should stay.",
        "Paste your layout brief into Canva, Microsoft Designer, or Copilot Create and pick the cleanest template. ChatGPT and Gemini can also draw a flyer image; Claude can lay out the text but cannot draw pictures.",
        "Optional: paste your final draft text into Design & Story Critic to cut extra words.",
      ],
      whatYouShouldSee:
        "An uncluttered 8.5x11 flyer or Teams banner where the headline, date/time, and RSVP link stand out immediately.",
      showWorkedExample: true,
      showCompanionSkills: true,
    },
    {
      stepNumber: 4,
      title: "Check dates, contrast, QR codes, and AI artwork",
      whatThisMeans:
        "AI design tools occasionally misspell words inside generated graphics or choose low-contrast pastel text that's hard to print. Run this 60-second check before hitting send.",
      howToDoIt: [
        "Scan any QR code with your own phone camera and click the short link to verify it works.",
        "Read every word on the graphic slowly to catch misspelled dates, room numbers, or AI text glitches.",
        "Check contrast (dark text on a light background prints cleanly even in black and white) and include the alt-text if sending by email.",
      ],
      whatYouShouldSee:
        "A sharp, accessible flyer that prints cleanly and leaves zero confusion about how to attend.",
      showSafetyAndFixes: true,
    },
  ],
};
