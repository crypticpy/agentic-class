export interface RecipeStoryIntro {
  scenario: string;
  whyThisBeatsPlainChat: string;
  whyPolishMatters: string;
}

export const RECIPE_STORIES: Record<string, RecipeStoryIntro> = {
  "mini-app": {
    scenario:
      "At Cedar Hollow Parks & Recreation, the shared equipment checkout spreadsheet keeps getting overwritten every week. Before opening any app tool, you set the scene with a short sample, brainstorm and lock a 3-screen plan, build a clickable prototype in your primary AI chat tool, and run a quick Polish and Safety check.",
    whyThisBeatsPlainChat:
      "Typing 'build me a checkout app' in a new chat creates unwanted logins and messy screens. Having a 2-minute scoping conversation first keeps version 1 small, clear, and easy to show leadership or your IT team.",
    whyPolishMatters:
      "Reviewing your plan or prototype with the AI Council catches missing fields, confusing button labels, or data-privacy gaps from a front-desk clerk's and IT reviewer's perspective. Repeat this Polish step anytime you want to sharpen a finished draft.",
  },
  dashboard: {
    scenario:
      "Your director at Cedar Hollow needs a 5-minute attendance and revenue snapshot for Monday's leadership meeting, not a 15-chart wall. You clean up the export first, talk through who is in the room so AI picks 3–5 focused KPIs with exact Excel formulas, verify one grand total by hand, and polish the executive takeaway.",
    whyThisBeatsPlainChat:
      "Pasting a raw CSV into plain chat and asking for a dashboard often double-counts rows or skips text-formatted numbers. Setting up a clean table and asking for verifiable Excel formulas keeps every figure trustworthy.",
    whyPolishMatters:
      "Running a Polish pass with Strategy Critic lets you read your own dashboard summary through your director's eyes, putting the main decision in the first paragraph and flagging any numbers that need context. You can repeat this pass before any big meeting.",
  },
  training: {
    scenario:
      "New front-desk staff at Cedar Hollow need a clear 1-page job aid and realistic practice quiz based on the official Facility Booking Policy, without misquoting a single refund or safety rule. You ground AI in the exact PDF first, build the handout and scenarios, and polish for scannability.",
    whyThisBeatsPlainChat:
      "Open chat blends your policy with general internet memory and can invent procedures without warning. Locking AI to your exact PDF ensures every step cites a real policy section and flags unclear lines instead of guessing.",
    whyPolishMatters:
      "A quick Polish pass with Design & Story Critic trims walls of text so busy front-desk staff can actually scan the sheet while someone is standing at the counter. You can repeat the pass when turning the handout into training slides.",
  },
  "event-flyer": {
    scenario:
      "A colleague at Cedar Hollow emailed a messy paragraph of notes for an upcoming staff Lunch & Learn and needs a clean 8.5×11 flyer by tomorrow. Instead of opening a design tool cold, you verify the 5 fast facts, brainstorm 3 headline angles with AI, build the layout, and polish for a 5-second hallway glance.",
    whyThisBeatsPlainChat:
      "Asking a design tool cold to 'make a poster' produces crowded text, awkward hierarchy, and misspelled dates. Settling the exact facts and headline wording in a quick chat conversation first makes the visual layout clean right away.",
    whyPolishMatters:
      "Polishing your flyer wording with Design & Story Critic helps you see it like someone walking past a break-room bulletin board, cutting extra words so the headline, date, time, and RSVP stand out in five seconds.",
  },
};

export interface RecipeMicroStep {
  action: string;
  why: string;
}

export interface RecipeWalkthroughStep {
  stepNumber: number;
  title: string;
  whatThisMeans: string;
  howToDoIt: RecipeMicroStep[];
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
        "You never want to paste real employee names, emails, or ID numbers into an app builder. A 'scrubbed sample' simply means 5 to 10 made-up rows that keep your exact column headers so AI understands the layout safely.",
      howToDoIt: [
        {
          action:
            "Open your tracking spreadsheet (or download our ready-made 40-row Cedar Hollow Equipment Checkout CSV below).",
          why: "Starting from a real column layout gives AI the exact fields your team actually tracks instead of making guesses.",
        },
        {
          action:
            "Copy the top header row plus 5 to 10 rows into a new blank sheet.",
          why: "AI only needs a handful of example rows to understand your structure. You never need to upload hundreds of rows.",
        },
        {
          action:
            "Replace real names, emails, or account numbers with made-up placeholders like 'Alex M.' or 'Item-01', then save or copy the rows.",
          why: "Scrubbing real details first turns your file into safe sample data you can practice with anywhere without risking privacy.",
        },
      ],
      whatYouShouldSee:
        "A tiny, safe table with clear column names (like Item, Borrowed By, Due Back, Date Returned) and zero private work data.",
      showPracticeFiles: true,
      quickTip:
        "If you don't have a spreadsheet handy, just download the practice CSV below and use the first 8 rows.",
    },
    {
      stepNumber: 2,
      title: "Turn your rows into a plain-English app plan",
      whatThisMeans:
        "If you open an app tool cold and type 'make me a tracker', it guesses wildly and adds logins or extra tabs you never asked for. Running the Mini-App Spec prompt first gives you a clear 1-page blueprint to hand the tool.",
      howToDoIt: [
        {
          action: "Click 'Copy Small Internal App Spec Prompt' below.",
          why: "Our saved checklist asks for screens, fields, and a clear 'Out of Scope for Version 1' list automatically.",
        },
        {
          action:
            "Open Microsoft Copilot Chat, ChatGPT, Claude, or Gemini and paste the prompt.",
          why: "Writing the plan in a normal chat keeps things calm and fast before any code gets written.",
        },
        {
          action:
            "At the bottom where it says '[Paste your notes...]', paste your 5 to 10 sample rows and add one sentence about who enters data vs. who reviews it.",
          why: "Naming the real people using the tool stops AI from designing a generic screen that misses how your front desk actually works.",
        },
      ],
      whatYouShouldSee:
        "A short spec listing 3 simple screens, your exact form fields, an 'Out of Scope for Version 1' list, and a ready-to-paste starter prompt at the bottom.",
      showSkillPrompt: true,
      quickTip:
        "Read the 'Out of Scope for version 1' section closely. Crossing off extra features now saves headaches later.",
    },
    {
      stepNumber: 3,
      title: "Compare with a real example, then build your first prototype",
      whatThisMeans:
        "You do not need to start in a separate developer tool like Lovable or Replit. Look at our worked example first, then paste your starter prompt into the browser AI chat tool you already use: Gemini Canvas, Claude Artifacts, ChatGPT, or Microsoft Copilot Studio if IT provides it.",
      howToDoIt: [
        {
          action:
            "Open the finished sample spec below and check that your version lists clear fields and 3 or fewer screens.",
          why: "Checking your plan against a finished example catches overgrown scope before you spend time building.",
        },
        {
          action:
            "If you use Copilot Cowork, Claude Cowork, or a personal coding tool, paste the Plan-Before-Build prompt first so the tool asks clarifying questions before creating files.",
          why: "Making multi-step tools pause for your approval prevents surprise login pages or unwanted extra folders.",
        },
        {
          action:
            "Paste your starter build prompt with made-up sample data only into Gemini (turn on Canvas to build right in the main panel), Claude Artifacts, ChatGPT, or Copilot Studio / Power Apps if your workplace gives you access. Explore Replit or Lovable on your own later when you want to practice hosting a live link.",
          why: "Starting in a browser tool you already know lets you test the 3 screens right away with zero setup friction.",
        },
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
        "Prototypes often look finished before real storage or permissions are hooked up, and centralized IT teams usually cannot adopt an outside prototype as-is. Take two minutes to test refreshing the page, confirm no real employee or customer data appears, and decide whether to use this as a visual spec for IT or explore hosting on your own in Part 4 of The Course.",
      howToDoIt: [
        {
          action:
            "Add one made-up item, refresh the browser tab, and check whether your entry stayed saved.",
          why: "A 5-second reload test shows right away whether entries are saved in browser storage or disappear on refresh.",
        },
        {
          action:
            "Confirm no real employee details, passwords, or confidential records appear anywhere in the prototype.",
          why: "Checking every screen yourself ensures no sensitive work data accidentally slipped in while testing.",
        },
        {
          action:
            "If anything broke or disappeared on refresh, expand the 'When it goes wrong' fixes below, and talk with your IT team before putting real work records into any app.",
          why: "Knowing common prototype snags saves frustration, and bringing a working visual mock-up to IT starts a much smoother conversation.",
        },
      ],
      whatYouShouldSee:
        "A working practice prototype you understand end-to-end, ready to demonstrate your idea to leadership or IT, or to take further on your own in Part 4 (Build an App).",
      showSafetyAndFixes: true,
    },
  ],

  dashboard: [
    {
      stepNumber: 1,
      title: "Check your export before asking AI for numbers",
      whatThisMeans:
        "Most dashboard errors happen because a raw CSV has mixed date formats, duplicate rows, blank cells, numbers stored as text, or missing months. Spend two minutes checking your export (or grab our Cedar Hollow practice CSV with those exact 5 planted issues).",
      howToDoIt: [
        {
          action:
            "Download the Monthly Program Metrics practice CSV below (plus the Answer Key to check yourself later), or open your own non-sensitive export.",
          why: "Having the Answer Key lets you prove whether you and AI caught every hidden spreadsheet snag.",
        },
        {
          action:
            "Scan the sheet for duplicate rows, blank cells, numbers stored as text, mixed month formats, or missing months, and remove any subtotal rows in your own exports.",
          why: "AI can sound completely confident while double-counting a duplicate row or skipping text-formatted numbers.",
        },
        {
          action:
            "Copy just the column headers and 5 sample rows (with no personal names or IDs) to paste into chat. Using our made-up practice file? Upload or paste the whole sheet.",
          why: "Showing AI the exact column headers lets it write working Excel formulas tailored to your real sheet.",
        },
      ],
      whatYouShouldSee:
        "One clean table where every row is a single record and every column has one clear header.",
      showPracticeFiles: true,
      quickTip:
        "Using Excel with Copilot? Click inside your data, pick Home > Format as Table (which tells Excel where your data starts and ends), and save to OneDrive or SharePoint first.",
    },
    {
      stepNumber: 2,
      title: "Pick 3 to 5 metrics and get exact formulas",
      whatThisMeans:
        "A good leadership dashboard answers 3 to 5 clear questions instead of cramming 15 charts onto one page. The Dashboard KPI Builder prompt audits your columns and writes exact Excel formulas (like SUMIFS or COUNTIFS) you can inspect.",
      howToDoIt: [
        {
          action: "Click 'Copy Dashboard & KPI Builder Prompt' below.",
          why: "This checklist forces AI to check data quality first and give you transparent Excel formulas instead of black-box numbers.",
        },
        {
          action:
            "Paste it into Copilot Chat, ChatGPT, Claude, or Gemini along with your column headers and 5 sample rows (or the whole practice sheet, so AI can see every planted problem).",
          why: "Working out the KPIs and formulas in chat first keeps the dashboard focused before you touch charts.",
        },
        {
          action:
            "Tell the AI who reads this report (for example, 'my department director in a 5-minute Monday meeting').",
          why: "Naming the reader keeps the metrics tied to real decisions instead of decorative vanity numbers.",
        },
      ],
      whatYouShouldSee:
        "A short data-cleanup list, 3 to 5 focused KPIs with exact Excel formulas, and a simple 3-row layout plan.",
      showSkillPrompt: true,
    },
    {
      stepNumber: 3,
      title: "Build the charts and check the totals by hand",
      whatThisMeans:
        "Never skip manual verification. Build the formulas in Excel and match one grand total against the raw tab before writing any leadership commentary.",
      howToDoIt: [
        {
          action:
            "Open our worked KPI example below to see what clean formulas and layout notes look like.",
          why: "Seeing a clean finished spec makes it easy to spot if AI gave you overly complicated formulas.",
        },
        {
          action:
            "Paste the formulas into Excel (or let Excel Copilot build the table and charts) and check one plain =SUM() against the raw data tab.",
          why: "Matching one plain =SUM() by hand catches misread ranges or text columns in 30 seconds.",
        },
        {
          action:
            "Once the numbers match, fill in the 4-sentence executive summary and optionally run Strategy Critic so the main takeaway sits in the first paragraph.",
          why: "Busy directors scan the opening two sentences first. Putting the bottom line up top makes your report useful right away.",
        },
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
        "Before sending the dashboard out, verify date ranges (make sure partial or missing months are clearly labeled) and check the troubleshooting notes if any column didn't sum properly.",
      howToDoIt: [
        {
          action:
            "Confirm the row count and grand totals match your cleaned data (and compare against the Answer Key if using the practice file).",
          why: "Checking row count alongside totals confirms no rows were silently dropped or double-counted.",
        },
        {
          action:
            "Check that no numeric columns were stored as text (use Excel's 'Convert to Number' if a sum looks too low).",
          why: "Text-formatted numbers look normal to the eye, yet =SUM() formulas can skip them without warning.",
        },
        {
          action:
            "If you will build this same dashboard next month, save your cleanup rules using the Skill Packager.",
          why: "Saving your rules once turns a 20-minute monthly cleanup into a 2-minute repeatable check.",
        },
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
        "Regular open chat pulls from general internet memory and can accidentally invent policy steps. A 'grounded workspace' (Copilot Workspaces or Gemini Notebook) locks AI strictly to the PDF you upload and gives clickable citations.",
      howToDoIt: [
        {
          action:
            "Gather the single current, approved version of your SOP or policy PDF (or download our Cedar Hollow Facility Booking Policy PDF below).",
          why: "Using one approved file prevents outdated policy rules from mixing into staff training.",
        },
        {
          action:
            "Open Copilot Workspaces (for internal Yellow docs at work) or Gemini Notebook (for public/fictional Green policies on a personal device). On ChatGPT or Claude, create a Project, add the file, and instruct it: 'Answer only from this file and quote the section.'",
          why: "Locking AI to your source document ensures every single step can be traced back to official text.",
        },
        {
          action:
            "Upload only the current policy file so older versions or unrelated handbooks don't get mixed in.",
          why: "Fewer, cleaner sources yield much sharper citations and fewer contradictions.",
        },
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
        "Instead of asking 'make a training', the Training & SOP Packager prompt forces AI to cite the exact policy section for every step and flag anything unclear as [Needs Subject-Matter Owner Clarification] instead of guessing.",
      howToDoIt: [
        {
          action: "Click 'Copy Training & SOP Packager Prompt' below.",
          why: "This checklist builds in mandatory citation rules and gap-flagging so AI cannot invent steps.",
        },
        {
          action:
            "Paste it into your grounded notebook and add one line about who the training is for (for example, 'new front-desk staff in week one').",
          why: "Naming the exact audience keeps the tone practical, plain, and focused on real counter decisions.",
        },
        {
          action:
            "Ask for the 1-page quick-reference card first, then the 5-question scenario quiz.",
          why: "Building one asset at a time produces tighter, cleaner formatting than asking for everything in one giant reply.",
        },
      ],
      whatYouShouldSee:
        "A scannable numbered checklist citing real section numbers, plus realistic workplace scenario questions and an answer key.",
      showSkillPrompt: true,
    },
    {
      stepNumber: 3,
      title: "Compare with a worked job aid and trim clutter",
      whatThisMeans:
        "Look at our sample quick-reference card below to check length and readability. If you're also turning the outline into slides, run Design & Story Critic to keep one clear idea per slide.",
      howToDoIt: [
        {
          action:
            "Open the worked Quick-Reference Card example below and compare formatting and citation style.",
          why: "Comparing side by side shows immediately whether your card fits cleanly on one scannable page.",
        },
        {
          action:
            "Click 3 to 5 citation markers in your notebook to verify they point to the right paragraphs in the policy.",
          why: "Spot-checking citations yourself catches subtle misinterpretations before new staff memorize them.",
        },
        {
          action:
            "Optional: paste your draft or slide outline into the Design & Story Critic prompt to trim walls of text.",
          why: "Polishing from a busy reader's perspective cuts clutter so staff can actually scan the card mid-shift.",
        },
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
        {
          action:
            "Check every line marked [Needs Subject-Matter Owner Clarification] and send those specific questions to the policy owner.",
          why: "Asking 2–3 targeted questions gets a much faster sign-off than emailing a whole policy draft.",
        },
        {
          action:
            "Confirm no procedural steps were invented outside the official source document.",
          why: "You remain responsible for accuracy. A 60-second check ensures full policy compliance.",
        },
        {
          action:
            "Review the troubleshooting tips below if citations looked off or quiz questions felt like trivia.",
          why: "Simple follow-up prompts turn trivia quizzes into realistic on-the-job judgment checks.",
        },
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
        "Design tools make messy posters when the wording isn't decided yet. Spend two minutes writing down the exact Who, What, When, Where, and RSVP action (or download our Cedar Hollow Lunch & Learn notes below).",
      howToDoIt: [
        {
          action:
            "Jot down: Event name, who it's for, exact date + day of week + time, room or link, and the single action you want people to take.",
          why: "Locking down all 5 facts before designing stops AI from filling gaps with placeholder dates or missing rooms.",
        },
        {
          action:
            "Or download our 'Lunch & Learn Event Details' text file below to practice with realistic messy notes.",
          why: "Practicing with Riley's messy email notes mirrors how real event requests actually land in your inbox.",
        },
        {
          action:
            "Double-check the date on a real calendar right now (confirm the weekday really matches the date).",
          why: "AI frequently pairs dates and weekdays incorrectly. Checking a real calendar once saves an embarrassing reprint.",
        },
      ],
      whatYouShouldSee:
        "One short block of verified facts with zero guesswork about times, locations, or registration links.",
      showPracticeFiles: true,
    },
    {
      stepNumber: 2,
      title: "Draft 3 headline options and a 3-tier layout brief",
      whatThisMeans:
        "Instead of typing 'make me a poster' straight into Canva or Designer, the Event Flyer Brief prompt gives you punchy headlines, a clear top-to-bottom visual hierarchy (Hook → Key Details → Call to Action), and a tailored design prompt.",
      howToDoIt: [
        {
          action: "Click 'Copy Event Flyer & Poster Brief Prompt' below.",
          why: "The checklist forces short, scannable blocks and generates accessibility alt-text automatically.",
        },
        {
          action:
            "Paste it into Copilot Chat, ChatGPT, Claude, or Gemini along with your event facts from Step 1.",
          why: "Brainstorming headlines in chat takes 30 seconds and gives you choices instead of settling for the first generic title.",
        },
        {
          action:
            "Pick the one headline that best fits your audience (benefit-first, direct, or warm).",
          why: "A clear, benefit-first headline is what makes someone actually pause at a break-room bulletin board.",
        },
      ],
      whatYouShouldSee:
        "Three short headline options, a clean Top / Middle / Bottom layout plan, a ready-to-paste design prompt, and alt-text for email sharing.",
      showSkillPrompt: true,
    },
    {
      stepNumber: 3,
      title: "Build the flyer and run the 5-second glance test",
      whatThisMeans:
        "The '5-second glance test' simply means stepping back from your screen for five seconds to see if a busy coworker can immediately spot the What, When, Where, and how to RSVP without squinting.",
      howToDoIt: [
        {
          action:
            "Peek at the finished Flyer Brief example below to see how concise the copy should stay.",
          why: "Seeing how few words belong on a flyer prevents cramming full email paragraphs onto a poster.",
        },
        {
          action:
            "Paste your layout brief into Canva (on a personal device), Microsoft Designer, or Copilot Create and pick the cleanest template. ChatGPT and Gemini can also draw flyer art; Claude lays out text cleanly but does not draw photos.",
          why: "Starting from a clean template with pre-written wording makes layout quick and consistent.",
        },
        {
          action:
            "Optional: paste your final draft text into Design & Story Critic to cut extra words.",
          why: "A quick Polish pass trims filler so your key details stay large and readable.",
        },
      ],
      whatYouShouldSee:
        "An uncluttered 8.5×11 flyer or Teams banner where the headline, date/time, and RSVP link stand out immediately.",
      showWorkedExample: true,
      showCompanionSkills: true,
    },
    {
      stepNumber: 4,
      title: "Check dates, contrast, QR codes, and AI artwork",
      whatThisMeans:
        "AI design tools occasionally misspell words inside generated graphics or choose low-contrast pastel text that's hard to print. Run this 60-second check before hitting send.",
      howToDoIt: [
        {
          action:
            "Scan any QR code with your own phone camera and click the short link to verify it opens the right page.",
          why: "Design tools never test whether a QR code actually works. Testing it yourself avoids a dead link on printed flyers.",
        },
        {
          action:
            "Read every word on the graphic slowly to catch misspelled dates, room numbers, or AI text glitches.",
          why: "Image generators draw letters like shapes and often scramble a digit or weekday.",
        },
        {
          action:
            "Check contrast (dark text on a light background prints cleanly even in black and white) and include the alt-text if sending by email.",
          why: "High contrast and alt-text make your flyer accessible to all staff and readable on office printers.",
        },
      ],
      whatYouShouldSee:
        "A sharp, accessible flyer that prints cleanly and leaves zero confusion about how to attend.",
      showSafetyAndFixes: true,
    },
  ],
};
