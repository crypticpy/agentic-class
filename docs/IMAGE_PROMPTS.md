# Image Prompts: Put AI to Work, Build Bigger Projects and the Field Guide

Written 2026-11-30. Thirty-two images for the three post-course sections.
Status: All 32 images have been generated, visually checked against the exact
text and house palette, saved as `1376 x 768` WebP in `public/images/`,
registered in `scripts/validate-content.mjs`, and wired into the site.

## The request list

Tick each one off as it is made, checked and saved to `public/images/`.

| # | File | Section | Screen or page |
| --- | --- | --- | --- |
| 1 | `work-hero.webp` | Put AI to Work | Home card, Screen 0.1 welcome |
| 2 | `five-levels-ladder.webp` | Put AI to Work | 0.1 The Five Levels |
| 3 | `research-brief-anatomy.webp` | Put AI to Work | 1.1 The Research Brief |
| 4 | `chain-with-gates.webp` | Put AI to Work | 2.1 and 2.2 |
| 5 | `engagement-phases.webp` | Put AI to Work | 3.1 The Engagement and Its Phases |
| 6 | `standing-team-memory.webp` | Put AI to Work | 4.1 and 4.2 |
| 7 | `ten-minute-review.webp` | Put AI to Work | 4.3 Reviewing Instead of Doing |
| 8 | `ready-when-you-arrive.webp` | Put AI to Work | 5.1 Ready When You Arrive |
| 9 | `morning-desk.webp` | Put AI to Work | 5.3 Your Morning Desk |
| 10 | `bridge-hero.webp` | Build Bigger Projects | Home card, Screen 0.1 welcome |
| 11 | `chat-vs-agent-tool.webp` | Build Bigger Projects | 0.1 What Changes |
| 12 | `permission-dial.webp` | Build Bigger Projects | 1.3 Build in Small Pieces |
| 13 | `project-loop.webp` | Build Bigger Projects | 1.1 to 1.4, and 2.3 |
| 14 | `three-tests.webp` | Build Bigger Projects | 2.3 Check It Like a Manager |
| 15 | `four-stage-journey.webp` | Core Course (/learn) | Course completion 'What's Next' roadmap bridge |
| 16 | `guide-hero.webp` | Field Guide | Home card, index |
| 17 | `guide-ai-as-teacher.webp` | Field Guide | Use AI as Your Teacher |
| 18 | `guide-agent-loop.webp` | Field Guide | What Makes Something an Agent |
| 19 | `guide-context-desk.webp` | Field Guide | Context |
| 20 | `guide-sub-agents.webp` | Field Guide | Sub-Agents |
| 21 | `guide-orchestration-patterns.webp` | Field Guide | Orchestration |
| 22 | `guide-fleet.webp` | Field Guide | Fleets |
| 23 | `guide-simple-wins.webp` | Field Guide | Cost, Speed and When Simple Wins |
| 24 | `guide-agent-workbench.webp` | Field Guide | Agent Workbenches |
| 25 | `guide-control-room.webp` | Field Guide | Control Rooms for Many Agents |
| 26 | `guide-run-your-own.webp` | Field Guide | Agents You Run Yourself |
| 27 | `guide-team-chat-agents.webp` | Field Guide | Bots |
| 28 | `guide-six-questions.webp` | Field Guide | Before Any of This Touches Real Work |
| 29 | `guide-keeping-up.webp` | Field Guide | Keeping Up Without Burning Out |
| 30 | `guide-connectors.webp` | Field Guide | Connectors and MCP |
| 31 | `guide-good-enough.webp` | Field Guide | Is It Good Enough? |
| 32 | `guide-project-ideas.webp` | Field Guide | Projects to Try Next |
| 33 | `guide-leading-governance.webp` | Lead & Govern | Leading, Sponsoring, and Governing AI Initiatives |
| 34 | `learning-hub-hero.webp` | Learning Hub | `/resources` Learning Hub hero |
| 35 | `guide-leading-teams.webp` | Lead & Govern | Leading an AI-Ready Team |

## How to use this file

1. Start a new chat for each image. Paste the **House style** block first, then
   the image's own prompt underneath it.
2. Attach two existing images as style references: `public/images/ai-council-roles.webp`
   and `public/images/project-folder-anatomy.webp`. Say "match this style".
3. Check every word in the result against **Text on the image**. Image models
   misspell. Regenerate if any word is wrong, missing or added.
4. Export at **1376 x 768** (16:9) as WebP and save under the listed file name
   in `public/images/`.
5. Wiring them in is a separate change: add each file name to the
   `editorialImages` list in `scripts/validate-content.mjs`, then place it using
   the **Where it goes** and **Alt text** lines below.

## House style (paste before every prompt)

```
Create a flat editorial infographic, 16:9 landscape, 1376 x 768 pixels.

Style: warm, calm and printed-looking, like a diagram in a well-designed staff
handbook. Solid warm cream background (#F5F0E4) with a very faint paper grain.
Flat shapes only: no gradients, no 3D, no glossy effects, no drop shadows beyond
a faint soft one, no photographs.

Colors, and only these: deep teal (#2F6466), terracotta (#B5502F), ochre gold
(#C99A3B), soft sage teal (#4A9087), charcoal (#262626) for text, and off-white
(#FBF8F1) for the inside of boxes.

Shapes: rounded rectangles with a thick colored outline (about 5 px) and an
off-white fill. Thick, simple arrows with rounded corners. Simple flat icons in
the same colors.

Type: a bold condensed sans-serif in capitals for the headline and for box
titles, in charcoal. A clean regular sans-serif for the smaller lines. Text must
be large, crisp, correctly spelled and fully inside its box.

Layout: headline centred at the top. One subtitle line beneath it in regular
weight. The diagram in the middle. One wide rounded bar along the bottom holding
a single closing line that starts with a bold label.

Do not include: people's faces, robots, glowing brains, circuit boards, company
logos, brand names, screenshots of software, or any text other than the exact
text listed below. Spell every word exactly as given.
```

For the three hero images (1, 10 and 16), use this instead of the paragraph on type
and layout: "An illustration with no text at all. No words, letters or numbers
anywhere in the image."

---

## Put AI to Work

### 1. Section hero
- **File:** `work-hero.webp`
- **Where it goes:** the Put AI to Work card on the home page, and the welcome panel on Screen 0.1.
- **Alt text:** An illustrated desk where one folder of papers flows along arrows into a row of finished reports.
- **Text on the image:** none.

```
A calm illustrated desk seen from above at a slight angle, in the same hand-drawn
flat style as the reference hero image. On the left, a single open folder with a
few loose papers and a pencil. Soft curved arrows lead from it to the right,
where four neat finished items sit in a row: a research report with a small
magnifying-glass mark, a chart page, a one-page memo, and a small tray holding
finished papers with a tick mark. A potted plant and a mug in one corner. Warm
cream desk surface. No text anywhere.
```

### 2. Five Levels of Advanced Workflows
- **File:** `five-levels-ladder.webp`
- **Where it goes:** Screen 0.1 (The Five Levels), above the ladder the page draws.
- **Alt text:** A staircase of five ascending levels of advanced workflows, from Level 1 Scoped Research at the bottom to Level 5 Multi-Model Portfolios at the top.

```
A staircase of five wide steps rising from bottom left to top right. Each step
is a rounded box with a number badge, a title in bold capitals, and one smaller
subtitle line. A small flat human figure icon with no face stands on the top step.
Step colors from bottom to top: deep teal, ochre gold, terracotta, soft sage teal,
deep teal.

Text on the image, exactly:
Headline: FIVE LEVELS OF ADVANCED WORKFLOWS
Subtitle: Grow one level at a time. AI carries more steps; you set goals and check quality.
Step 1: 1. SCOPED RESEARCH / Clear Briefs & Sources
Step 2: 2. CHAINED WORKFLOWS / Linked Checklists & Gates
Step 3: 3. PROJECT ORCHESTRATION / Plan, Delegate & Verify
Step 4: 4. STANDING ROUTINES / Repeatable Weekly Systems
Step 5: 5. MULTI-MODEL PORTFOLIOS / Specialist Roles & Models
Bottom bar: Rule: Climb one level at a time. A human reviews everything before it leaves.
```

### 3. Anatomy of a research brief
- **File:** `research-brief-anatomy.webp`
- **Where it goes:** Screen 1.1 (The Research Brief), in "The idea".
- **Alt text:** A one-page brief with six labelled parts: the question, the decision it serves, what we already believe, in and out of scope, sources to trust, and what to return.

```
On the left, one large sheet of paper drawn flat, with six short horizontal bands
on it. From each band, a thin arrow runs right to a rounded label box. Six label
boxes stacked in a column, alternating teal, ochre and terracotta outlines.

Text on the image, exactly:
Headline: A ONE-PAGE RESEARCH BRIEF
Subtitle: A loose question gets a confident report about the wrong thing
Label 1: THE QUESTION
Label 2: THE DECISION IT SERVES
Label 3: WHAT WE ALREADY BELIEVE
Label 4: IN SCOPE AND OUT OF SCOPE
Label 5: SOURCES TO TRUST
Label 6: WHAT TO RETURN
Bottom bar: Do not skip number 3. Write down what you believe so the research tests it.
```

### 4. A chain with gates
- **File:** `chain-with-gates.webp`
- **Where it goes:** Screens 2.1 and 2.2 (From a Task to a Chain, Build Your First Chain).
- **Alt text:** Four steps in a row, data check, count, draft and you decide, with a checkpoint gate between each pair.

```
Four rounded boxes in a horizontal row joined by thick arrows. Between each pair
of boxes, a small gate icon (two posts and a bar, like a level-crossing barrier)
in terracotta sits on the arrow. An input sheet icon enters at the far left and a
finished page icon leaves at the far right. The fourth box has an ochre outline
and a small flat hand icon; the first three have teal outlines.

Text on the image, exactly:
Headline: FROM ONE TASK TO A CHAIN
Subtitle: One input goes in. A finished package comes out.
Box 1: 1. DATA CHECK
Box 2: 2. COUNT
Box 3: 3. DRAFT
Box 4: 4. YOU DECIDE
Label under each gate: GATE
Bottom bar: Rule: Never pass an unchecked result to the next step.
```

### 5. The five phases of an engagement
- **File:** `engagement-phases.webp`
- **Where it goes:** Screen 3.1 (The Engagement and Its Phases).
- **Alt text:** Five phases in a row, scope, diagnose, options, recommend and challenge, each with the role that does it.

```
Five rounded boxes in a horizontal row joined by arrows, each with a number, a
title in bold capitals and a smaller role line beneath. The fifth box has a
terracotta outline and a small shield icon; an arrow curves from it back to the
fourth box. The others alternate teal and ochre.

Text on the image, exactly:
Headline: THE CONSULTING ENGAGEMENT
Subtitle: Several roles work one problem in five phases
Box 1: 1. SCOPE / Engagement Manager
Box 2: 2. DIAGNOSE / Analyst
Box 3: 3. OPTIONS / Strategist
Box 4: 4. RECOMMEND / Engagement Manager
Box 5: 5. CHALLENGE / Critic
Bottom bar: Rule: The Critic's job is to knock it down. You decide what survives.
```

### 6. A standing team and its memory
- **File:** `standing-team-memory.webp`
- **Where it goes:** Screens 4.1 and 4.2 (Design Your Team, Give the Team a Memory).
- **Alt text:** Four roles, researcher, analyst, drafter and critic, around a shared folder holding standing instructions, reference files and a running log, with you as manager above.

```
In the centre, a large rounded box drawn as an open folder holding three stacked
labelled strips. Around it, four smaller rounded boxes at the corners, each
joined to the folder by a short arrow. Above the folder, a teal circle. Corner
box colors: teal, ochre, sage, terracotta.

Text on the image, exactly:
Headline: A TEAM THAT STAYS AND REMEMBERS
Subtitle: Set the roles up once. Keep one shared memory.
Circle: YOU / Manager
Corner boxes: RESEARCHER, ANALYST, DRAFTER, CRITIC
Folder title: SHARED MEMORY
Folder strips: Standing instructions / Reference files / Running log
Bottom bar: Rule: One owner for every output. Corrections go in the running log.
```

### 7. The ten-minute review
- **File:** `ten-minute-review.webp`
- **Where it goes:** Screen 4.3 (Reviewing Instead of Doing).
- **Alt text:** Three columns: read in full, sample three facts at random, and send back if a number has no source.

```
Three tall rounded boxes side by side, each with a simple icon at the top: an
open page, three dice, and a return arrow. Outlines teal, ochre, terracotta. A
small stopwatch icon sits beside the headline.

Text on the image, exactly:
Headline: THE TEN-MINUTE REVIEW
Subtitle: Do not trust it because it reads well. Do not redo it either.
Box 1: READ IN FULL / The opening, every number, every recommendation
Box 2: SAMPLE THREE / Three facts picked at random, traced to the source
Box 3: SEND BACK IF / Any number has no source
Bottom bar: Rule: If one of three is wrong, sample three more.
```

### 8. Ready when you arrive
- **File:** `ready-when-you-arrive.webp`
- **Where it goes:** Screen 5.1 (Work That Is Ready When You Arrive).
- **Alt text:** A written standing order leads to public web pages being checked on a schedule, and a short briefing waiting on a desk in the morning.

```
Three scenes left to right joined by arrows. Left: a sheet of paper with a small
clock icon. Middle: three small web-page icons with a magnifying glass over
them and a small globe. Right: a tidy desk with one short page lying on it and a
rising sun through a window. No people.

Text on the image, exactly:
Headline: READY WHEN YOU ARRIVE
Subtitle: You ask once. The preparation is done before you sit down.
Label under scene 1: A STANDING ORDER
Label under scene 2: PUBLIC SOURCES ONLY
Label under scene 3: A SHORT BRIEFING
Bottom bar: Rule: Ask IT before connecting any work system. Do not manage agents off the clock.
```

### 9. The morning desk
- **File:** `morning-desk.webp`
- **Where it goes:** Screen 5.3 (Your Morning Desk).
- **Alt text:** Two trays on a desk, one for items that need your decision and one for information, with an arrow showing decisions come first.

```
A desk seen from the front with two paper trays side by side. The left tray has
a terracotta outline and holds two sheets, each with a question mark. The right
tray has a teal outline and holds two sheets, each with a tick. A bold circled 1
sits above the left tray and a circled 2 above the right. Several thin arrows
arrive from the top edge into both trays.

Text on the image, exactly:
Headline: YOUR MORNING DESK
Subtitle: Everything lands in one place, sorted into two groups
Left tray: NEEDS MY DECISION / An agent is waiting
Right tray: FOR INFORMATION / Read and sample
Bottom bar: Rule: Nothing leaves the desk without a human read.
```

---

## Build Bigger Projects

### 10. Section hero
- **File:** `bridge-hero.webp`
- **Where it goes:** the Build Bigger Projects card on the home page, and the welcome panel on Screen 0.1.
- **Alt text:** An illustrated home desk with a laptop, an open folder of files beside it, and a finished report page.
- **Text on the image:** none.

```
A calm illustrated home desk seen from above at a slight angle, in the same flat
hand-drawn style as the reference hero image. An open laptop drawn very simply, with a blank
cream screen. Beside it, one open folder with four or five
file sheets fanned out, and soft curved arrows running from the folder to a
single finished page showing simple bars. A small bridge-shaped paperweight, a
mug and a plant. Evening-warm cream and ochre tones. No text anywhere, and
nothing on the laptop screen.
```

### 11. Chat tool and agent tool
- **File:** `chat-vs-agent-tool.webp`
- **Where it goes:** Screen 0.1 (What Changes When AI Works in Your Files).
- **Alt text:** Two panels. In a chat tool you carry files in and answers out. With an agent tool, the AI works inside a folder and you approve each change.

```
Two large rounded panels side by side. Left panel, teal outline: a speech-bubble
icon in the middle, a file icon with an arrow going in from the left, and an
answer sheet with an arrow coming out to the right, with a small hand carrying
it. Right panel, terracotta outline: an open folder containing several file
icons, a small gear icon inside the folder, and a tick-box icon at the folder's
edge.

Text on the image, exactly:
Headline: WHAT CHANGES
Subtitle: The AI stops handing you answers and starts working in your files
Left panel title: A CHAT TOOL
Left panel line: You carry files in and results out
Right panel title: AN AGENT TOOL
Right panel line: It works inside one folder. You approve each change.
Bottom bar: Rule: Your own computer, a practice folder, and made-up data.
```

### 12. The permission dial
- **File:** `permission-dial.webp`
- **Where it goes:** Screen 1.3 (Build in Small Pieces).
- **Alt text:** A dial with three positions: asks every time, edits files without asking, and no limits, which is crossed out.

```
A large simple dial in the centre, like the knob on an oven, with a pointer
aimed at the first of three positions. Three rounded boxes sit around the upper
arc of the dial, left to right, in teal, ochre and terracotta. The third box has
a bold diagonal strike through it and a small "no entry" icon.

Text on the image, exactly:
Headline: HOW MUCH MAY IT DO WITHOUT ASKING?
Subtitle: Every agent tool has this setting. The names differ.
Box 1: ASKS EVERY TIME / Start here
Box 2: EDITS FILES, ASKS BEFORE COMMANDS / After a few sessions
Box 3: NO LIMITS / Never
Bottom bar: Rule: If you do not understand a request, ask what it does before you say yes.
```

### 13. The project loop
- **File:** `project-loop.webp`
- **Where it goes:** the Unit 1 screens (1.1 to 1.4), and Screen 2.3.
- **Alt text:** A loop of five steps: house rules, plan, build one step, check it yourself, and save a copy, with an arrow returning from save to build.

```
Five rounded boxes arranged as a wide loop, joined clockwise by thick arrows.
The first two boxes sit on the left as a lead-in; the last three form a circle
on the right, with an arrow returning from the fifth box to the third. Icons: a
page with a pin, a checklist, a single brick, an eye, and two stacked folders.
Outlines alternate teal, ochre and terracotta.

Text on the image, exactly:
Headline: HOW A PROJECT GOES
Subtitle: Slow to start, quick to finish
Box 1: 1. HOUSE RULES
Box 2: 2. PLAN
Box 3: 3. BUILD ONE STEP
Box 4: 4. CHECK IT YOURSELF
Box 5: 5. SAVE A COPY
Bottom bar: Rule: One step, one look. Never ten steps and then a look.
```

### 14. Three tests
- **File:** `three-tests.webp`
- **Where it goes:** Screen 2.3 (Check It Like a Manager).
- **Alt text:** Three tests for anything an agent builds: a known answer, an awkward input, and a fresh start.

```
Three rounded boxes in a row, each with a large flat icon above the text: a
target with a tick, an empty form field with a cursor, and a power button with a
circular arrow. Outlines teal, ochre, terracotta.

Text on the image, exactly:
Headline: THREE TESTS, RUN BY YOU
Subtitle: You check what it does. You do not read code.
Box 1: A KNOWN ANSWER / A number you can count by hand
Box 2: AN AWKWARD INPUT / Leave a box empty. Pick a filter with no results.
Box 3: A FRESH START / Close everything and open it again
Bottom bar: Rule: Check a part as well as the total. A right total can hide wrong parts.
```

### 15. The whole journey
- **File:** `four-stage-journey.webp`
- **Where it goes:** Core Course (`/learn`), on the course completion "What's Next" roadmap bridge.
- **Alt text:** A path through four stages: The Course, Put AI to Work, Build Bigger Projects and The Field Guide.

```
A gently winding path running left to right with four round stops along it, like
a simple trail map. Each stop has a rounded label box above or below it. The
four stops are solid teal, ochre, terracotta and sage. Small flat icons at the
stops: a graduation cap, a briefcase, a folder with a gear, and an open book.

Text on the image, exactly:
Headline: WHERE THIS GOES
Subtitle: Four stages, each one handing you more of the wheel
Stop 1: THE COURSE / Learn the tools, step by step
Stop 2: PUT AI TO WORK / Hand real work to AI, in the tool you have
Stop 3: BUILD BIGGER PROJECTS / AI works in your files, on your own computer
Stop 4: THE FIELD GUIDE / Ideas explained. Your AI teaches the rest.
Bottom bar: Start anywhere you are comfortable. Each stage stands by itself.
```

---

## The Field Guide

One image per page, plus a hero. On each page the image goes in "The idea",
above the grid of parts that the page draws. The words on each image match that
page's parts, so if a page's parts change, its image has to be remade.

### 16. Section hero
- **File:** `guide-hero.webp`
- **Where it goes:** the Field Guide card on the home page, and the top of the Field Guide index.
- **Alt text:** An illustrated open field notebook with small sketches of connected shapes, beside binoculars and a pencil.
- **Text on the image:** none.

```
A calm illustration seen from above at a slight angle, in the same flat
hand-drawn style as the reference hero image. An open field notebook lies on a
warm cream surface. On its pages are small simple sketches made of circles,
rounded boxes and arrows, like a naturalist's drawings of how things connect:
one loop, one chain of four boxes, one box with three smaller boxes beneath it.
Beside the notebook: a pair of binoculars, a pencil, a folded paper map and a
small plant. No text, letters or numbers anywhere, including on the notebook
pages.
```

### 17. Use AI as your teacher
- **File:** `guide-ai-as-teacher.webp`
- **Where it goes:** Field Guide page "Use AI as Your Teacher".
- **Alt text:** Six things a teach-me prompt asks for: start from me, small pieces, check it landed, my world, honest limits, and teach it back.

```
Six rounded boxes in two rows of three, each with a small flat icon: a person
outline with a question mark, a row of three small blocks, a tick in a circle,
an office building, a warning triangle, and two speech bubbles facing each
other. Outlines alternate teal, ochre and terracotta. A thin dotted path runs
through the six boxes in order.

Text on the image, exactly:
Headline: ASK TO BE TAUGHT, NOT TOLD
Subtitle: Six things to ask for, on any subject
Box 1: START FROM ME / Ask what I already know
Box 2: SMALL PIECES / One idea at a time
Box 3: CHECK IT LANDED / Ask me a question
Box 4: MY WORLD / Use an office like mine
Box 5: HONEST LIMITS / Say when you are unsure
Box 6: TEACH IT BACK / I explain it to you
Bottom bar: Caution: An AI can be out of date and sure of itself. Ask for sources and check one.
```

### 18. The agent loop
- **File:** `guide-agent-loop.webp`
- **Where it goes:** Field Guide page "What Makes Something an Agent".
- **Alt text:** A goal leads into a loop of three steps, decide, act and look, which repeats until the agent stops or asks you.

```
On the left, one rounded box with a flag icon. An arrow leads from it into a
large circular loop made of three rounded boxes joined clockwise by thick curved
arrows. Icons on the three boxes: a signpost, a spanner, an eye. From the
bottom of the loop, one arrow leaves to the right and ends at a rounded box with
a hand icon. Loop boxes in teal, ochre and sage; the first and last boxes in
terracotta.

Text on the image, exactly:
Headline: WHAT MAKES IT AN AGENT
Subtitle: A chat answers once. An agent keeps going round.
Left box: GOAL / What finished looks like
Loop box 1: DECIDE / Pick the next step
Loop box 2: ACT / Use a tool
Loop box 3: LOOK / Read what came back
Right box: STOP OR ASK YOU
Bottom bar: Remember: Each step depends on the last. A small early mistake travels the whole way.
```

### 19. Context is desk space
- **File:** `guide-context-desk.webp`
- **Where it goes:** Field Guide page "Context: What the Agent Knows Right Now".
- **Alt text:** A desk holding five labelled piles: standing instructions, your request, files it has read, results from tools, and the conversation so far. One sheet is sliding off the edge.

```
A wide desk seen from above, drawn as one large rounded rectangle with an ochre
outline. On it sit five neat labelled piles of paper of different heights. At
the far right edge, one loose sheet is sliding off the desk, drawn with two
small motion lines. No people.

Text on the image, exactly:
Headline: CONTEXT IS DESK SPACE
Subtitle: An agent can only work with what is on the desk right now
Pile 1: STANDING INSTRUCTIONS
Pile 2: YOUR REQUEST
Pile 3: FILES IT HAS READ
Pile 4: RESULTS FROM TOOLS
Pile 5: THE CONVERSATION SO FAR
Label beside the sliding sheet: Falls off when the desk is full
Bottom bar: Habit: If it must always be known, write it in a file. Start fresh when a session wanders.
```

### 20. Sub-agents
- **File:** `guide-sub-agents.webp`
- **Where it goes:** Field Guide page "Sub-Agents".
- **Alt text:** A main agent at a full desk hands a brief to a helper at a clean desk, who does the work and sends back a short report.

```
Two desks side by side seen from above. The left desk, teal outline, is
crowded with papers. The right desk, ochre outline, is empty except for one
sheet. A thick arrow runs from left to right across the top carrying a small
page icon. A second thick arrow runs from right to left across the bottom
carrying a smaller page icon with a tick. No people: each desk has only a
simple empty chair.

Text on the image, exactly:
Headline: HANDING A JOB TO A HELPER
Subtitle: The helper starts at a clean desk and knows only the brief
Left desk label: MAIN AGENT
Right desk label: HELPER
Top arrow label: 1. THE BRIEF
Right desk note: 2. A CLEAN DESK
Under right desk: 3. THE WORK
Bottom arrow label: 4. THE REPORT
Bottom bar: Rule: A vague brief gets confident work on the wrong question. Ask to see the report word for word.
```

### 21. Four ways to arrange agents
- **File:** `guide-orchestration-patterns.webp`
- **Where it goes:** Field Guide page "Orchestration".
- **Alt text:** Four small diagrams: a chain, a split and gather, a router, and a maker and checker.

```
Four equal panels in a two-by-two grid, each a rounded box with a title and a
tiny diagram made of small circles and arrows. Panel 1 (teal): three circles in
a row joined by arrows. Panel 2 (ochre): one circle fanning out to three
circles, which converge on one circle. Panel 3 (sage): one diamond with arrows
to three separate circles. Panel 4 (terracotta): two circles with one arrow
going each way between them, forming a loop.

Text on the image, exactly:
Headline: FOUR WAYS TO ARRANGE AGENTS
Subtitle: Every impressive diagram is built from these
Panel 1: CHAIN / One after another
Panel 2: SPLIT AND GATHER / Separate pieces, then combined
Panel 3: ROUTER / Send it to the right specialist
Panel 4: MAKER AND CHECKER / One produces, one reviews
Bottom bar: Ask: Which of the four is each part, and where does a person sit?
```

### 22. What a fleet needs
- **File:** `guide-fleet.webp`
- **Where it goes:** Field Guide page "Fleets".
- **Alt text:** Several agents report into one desk with two trays, and a person reads everything before it leaves.

```
Across the top, five small rounded boxes in a row, each with a small gear icon,
each sending a thin arrow downward. The arrows converge on one wide desk in the
middle, which holds two trays side by side: a terracotta tray and a teal tray.
Below the desk, one arrow leads down through a small gate icon with an eye on
it, then out to an envelope icon. At the far right, a small waste-paper basket
with a calendar icon above it.

Text on the image, exactly:
Headline: WHAT A FLEET NEEDS
Subtitle: Many jobs at once. One person supervising.
Label above the top row: SEPARATE BRIEFS
Desk label: ONE DESK
Trays: NEEDS MY DECISION / FOR INFORMATION
Gate label: A HUMAN READ
Basket label: A MONTHLY CLEAR-OUT
Bottom bar: Truth: Your attention does not grow when you add agents.
```

### 23. Start simple
- **File:** `guide-simple-wins.webp`
- **Where it goes:** Field Guide page "Cost, Speed and When Simple Wins".
- **Alt text:** Six steps from a better prompt up to a fleet, with cost, time and ways to fail rising at each step.

```
Six rounded boxes rising left to right like shallow steps. The first box is the
largest and brightest, in teal; each later box is slightly smaller and the
colors move through sage and ochre to terracotta. Beneath the steps, one long
thin wedge shape widens from left to right. A large arrow labelled at its tail
points at the first box.

Text on the image, exactly:
Headline: START SIMPLE
Subtitle: Take the next step only when the simpler thing has failed
Step 1: A BETTER PROMPT
Step 2: A SAVED CHECKLIST
Step 3: A CHAIN
Step 4: ONE AGENT
Step 5: A SMALL TEAM
Step 6: A FLEET
Arrow label: START HERE
Wedge label: Cost, time and ways to fail
Bottom bar: Ask first: What went wrong with the simpler version?
```

### 24. The agent workbench
- **File:** `guide-agent-workbench.webp`
- **Where it goes:** Field Guide page "Agent Workbenches".
- **Alt text:** A workbench with an open folder on it and six labelled tools on the wall: house rules file, planning mode, permission setting, undo, skills folder and helpers.

```
A simple workshop scene, front view. A sturdy workbench with one open folder of
files on it. On the wall behind, a pegboard with six rounded label tags hanging
in two rows of three, each with a small flat icon: a pinned page, a checklist, a
dial, a curved back-arrow, a folder with a star, and two small figures with no
faces. A doorway at the right edge with a small hand icon beside it.

Text on the image, exactly:
Headline: THE AGENT WORKBENCH
Subtitle: You bring a folder. The agent has tools. You stand at the door.
Tag 1: HOUSE RULES FILE
Tag 2: PLANNING MODE
Tag 3: PERMISSION SETTING
Tag 4: UNDO
Tag 5: SKILLS FOLDER
Tag 6: HELPERS
Bottom bar: Good news: Learn these six in one tool and you can find them in any other.
```

### 25. The control room
- **File:** `guide-control-room.webp`
- **Where it goes:** Field Guide page "Control Rooms for Many Agents".
- **Alt text:** One screen showing three agents, each working on its own separate copy of a project, with their status and a review step.

```
One large rounded panel drawn like a wall display, teal outline. Inside it,
three horizontal rows. Each row has, from left to right: a small gear icon, a
small folder icon, a short status pill, and a small eye icon. The three status
pills are ochre, terracotta and sage. Below the panel, three separate folder
icons sit apart from each other, each joined by a thin line to one row. At the
right of the panel, a small clock icon and a small speech-bubble icon.

Text on the image, exactly:
Headline: A CONTROL ROOM FOR AGENTS
Subtitle: No AI of its own. It runs the agents you already have.
Status pills, top to bottom: WORKING / WAITING FOR YOU / DONE
Label under the three folders: SEPARATE COPIES
Label beside the eye icons: REVIEW
Label beside the clock and speech bubble: TRIGGERS
Bottom bar: Be honest: These expect you to know Git. Understand them before you install one.
```

### 26. An agent you run yourself
- **File:** `guide-run-your-own.webp`
- **Where it goes:** Field Guide page "Agents You Run Yourself".
- **Alt text:** An open box containing the harness, with an empty slot where you plug in a model, your data kept at home, and a spanner for upkeep.

```
An open cardboard box in the centre, drawn flat, with a rounded machine shape
inside it. The machine has one clearly empty socket on its side. To the right
of the box, a separate rounded cube with a plug, drawn with a dashed outline
and an arrow pointing toward the empty socket. To the left, a small house icon
with a folder inside it. Below the box, a spanner icon. Colors: box in ochre,
machine in teal, dashed cube in terracotta, house in sage.

Text on the image, exactly:
Headline: AN AGENT YOU RUN YOURSELF
Subtitle: Free and open. Everything about it is yours to look after.
Machine label: THE HARNESS / In the box
Dashed cube label: THE MODEL / Not included
House label: YOUR DATA / Stays on your machine
Spanner label: UPKEEP / Your job
Bottom bar: Remember: A program running as you can do whatever you can do on that computer.
```

### 27. Agents in your team's tools
- **File:** `guide-team-chat-agents.webp`
- **Where it goes:** Field Guide page "Bots: Agents That Live in Your Team's Tools".
- **Alt text:** Four shapes of shared agent: in team chat, in the cloud, on a schedule, and built by your team, with an administrator's key above them all.

```
Four rounded boxes in a row, each with a flat icon above the text: a chat
thread with one highlighted message, a cloud with a small gear, a calendar with
a clock, and a toolbox. Outlines teal, sage, ochre, terracotta. Above the row,
centred, one large key icon inside a rounded badge, with four thin lines running
down from the badge to the four boxes.

Text on the image, exactly:
Headline: AGENTS IN YOUR TEAM'S TOOLS
Subtitle: You message it like a colleague. It acts for the organization.
Badge: AN ADMINISTRATOR DECIDES WHAT IT CAN READ AND DO
Box 1: IN TEAM CHAT / Call it by name in a channel
Box 2: IN THE CLOUD / Runs while your laptop is closed
Box 3: ON A SCHEDULE / A standing order
Box 4: BUILT BY YOUR TEAM / One job, its own instructions
Bottom bar: Rule: Never ask a shared agent anything you would not post in that channel.
```

### 28. Six questions before real work
- **File:** `guide-six-questions.webp`
- **Where it goes:** Field Guide page "Before Any of This Touches Real Work".
- **Alt text:** Six questions to bring to IT, records and legal: what can it reach, what can it change, where does the data go, is what it makes a record, who answers for it, and how do we switch it off.

```
Six rounded boxes in two rows of three, each with a large number and a flat
icon: a hand reaching toward a folder, a pencil, a globe with an arrow, a filing
box, a person outline with a badge and no face, and a power switch. Outlines
alternate teal, ochre and terracotta. Behind the grid, very faint, the outline
of a civic building with columns.

Text on the image, exactly:
Headline: SIX QUESTIONS BEFORE REAL WORK
Subtitle: Bring these, in writing, to IT, records and legal
Box 1: WHAT CAN IT REACH?
Box 2: WHAT CAN IT CHANGE?
Box 3: WHERE DOES THE DATA GO?
Box 4: IS WHAT IT MAKES A RECORD?
Box 5: WHO ANSWERS FOR IT?
Box 6: HOW DO WE SWITCH IT OFF?
Bottom bar: Never: "It worked on the practice files" is not approval.
```

### 29. Twenty minutes a month
- **File:** `guide-keeping-up.webp`
- **Where it goes:** Field Guide page "Keeping Up Without Burning Out".
- **Alt text:** A monthly routine of four small things: one source, one question, one experiment and one note.

```
A single calendar page in the centre with one day circled. Around it, four
rounded boxes at the corners, each joined to the calendar by a short curved
arrow, each with a flat icon: a newspaper, a question mark in a speech bubble, a
small flask, and a notepad with a pencil. Outlines teal, ochre, sage,
terracotta. A mug sits beside the calendar.

Text on the image, exactly:
Headline: TWENTY MINUTES A MONTH
Subtitle: The tools change fast. The ideas change slowly.
Box 1: ONE SOURCE / Your tool's "what's new" page
Box 2: ONE QUESTION / What changed that affects my work?
Box 3: ONE EXPERIMENT / Try one thing on a practice file
Box 4: ONE NOTE / Add it to your operating plan
Bottom bar: Ignore anyone who says you are already behind.
```

### 30. Connectors and MCP
- **File:** `guide-connectors.webp`
- **Where it goes:** Field Guide page "Connectors and MCP".
- **Alt text:** Four steps of a connector: the app, the sign-in, the actions (read vs. write), and the approval setting asking before every write action.

```
Four equal-sized rounded boxes left to right joined by thick simple arrows
(outlines teal, ochre, sage, terracotta), each with a flat icon above the text:
a calendar and folder, a keycard badge, a checklist with eye and pencil, and a
toggle beside a raised hand.

Text on the image, exactly:
Headline: CONNECTORS AND MCP
Subtitle: An approved keycard between your AI tool and another app
Box 1: 1. THE APP / Calendar, drive, or ticket queue
Box 2: 2. THE SIGN-IN / Your account's access and no more
Box 3: 3. THE ACTIONS / Some read, some write
Box 4: 4. APPROVAL SETTING / Ask before every write action
Bottom bar: Rule: Turn off write actions you do not need. Ask IT before connecting a work system.
```

### 31. Is it good enough?
- **File:** `guide-good-enough.webp`
- **Where it goes:** Field Guide page "Is It Good Enough?".
- **Alt text:** Five steps to evaluate an agent: test cases, pass rules written first, repeat runs, a results table, and a decision to use, fix, or do it by hand.

```
Five equal-sized rounded boxes left to right joined by thick simple arrows
(outlines teal, ochre, sage, teal, terracotta), each with a flat icon above the
text: stacked sheets, a checklist with check, circular repeat arrows, a grid
table, and a two-way signpost.

Text on the image, exactly:
Headline: IS IT GOOD ENOUGH?
Subtitle: Test on known answers and set pass rules before you rely on it
Box 1: 1. TEST CASES / Five to ten known answers
Box 2: 2. PASS RULES / Written before the first run
Box 3: 3. REPEAT RUNS / Run each case 2 or 3 times
Box 4: 4. RESULTS TABLE / Pass, fail, and what went wrong
Box 5: 5. DECISION / Use, fix, or do it by hand
Bottom bar: Rule: One good run proves it can work. A small test set proves you can trust it.
```

### 32. Six practice projects
- **File:** `guide-project-ideas.webp`
- **Where it goes:** Field Guide page "Projects to Try Next".
- **Alt text:** Six practice projects ordered smallest first, from a meeting minutes action list and policy Q&A sheet to a one-page report and tested weekly briefing.

```
Six equal-sized rounded boxes in two rows of three (teal outlines 1-2, ochre
3-4, terracotta 5-6), each with a flat icon: checklist, locked document, table
with magnifying glass, chain link, bar-chart webpage, and calendar with clock.

Text on the image, exactly:
Headline: SIX PRACTICE PROJECTS, SMALLEST FIRST
Subtitle: Public or made-up data only. Finish one in one to three sittings.
Box 1: 1. MINUTES TO ACTION LIST / Saved checklist
Box 2: 2. POLICY QUESTION SHEET / Source-locked Q&A
Box 3: 3. THREE-ORG COMPARISON / Research brief & blanks
Box 4: 4. INTAKE CHAIN / Chains and gates
Box 5: 5. ONE-PAGE REPORT / Plan, build, check
Box 6: 6. TESTED WEEKLY BRIEFING / Schedule & test set
Bottom bar: Test: Describe it in one sentence, check it by hand, and use zero real work records.
```

### 33. Leading an AI-ready team
- **File:** `guide-leading-teams.webp`
- **Where it goes:** Lead & Govern page "Leading an AI-Ready Team".
- **Alt text:** Four connected cards for leading an AI-ready team: Model It Openly, Safe Experimentation, Redesign Together, and Quality Over Count.

```
Four rounded cards in a clean horizontal row across the middle (alternating deep
teal, ochre gold, terracotta, and soft sage teal outlines), each with a simple
flat icon at top (compass, shield, checklist board, checkmark badge), a bold
uppercase title, and one crisp subtitle line. Gentle connecting arrows link all
four cards together.

Text on the image, exactly:
Headline: LEADING AN AI-READY TEAM
Subtitle: Active manager habits matter twice as much as individual tool tricks
Card 1: 1. MODEL IT OPENLY / Share real wins & misses
Card 2: 2. SAFE EXPERIMENTATION / Green data & clear rules
Card 3: 3. REDESIGN TOGETHER / Brainstorm team workflows
Card 4: 4. QUALITY OVER COUNT / Reward verified outcomes
Bottom bar: Rule: Measure hours saved and quality gained, never raw prompt counts.
```

### 34. Low-risk, high-value AI wins (2x2 Matrix)
- **File:** `lead-risk-value-quadrant.webp`
- **Where it goes:** Lead & Govern Module 3 ("Picking Low-Risk, High-Value AI Wins").
- **Alt text:** 2x2 Risk versus Value matrix showing where to start: Low-Risk, High-Value public data wins in the green sweet spot, while sensitive personal data or decisions affecting people move to IT and Legal review.

### 35. Building an AI learning culture
- **File:** `lead-learning-ecosystem.webp`
- **Where it goes:** Lead & Govern Module 2 ("Building a Learning Culture: Workshops, Peers & Vendor Partners").
- **Alt text:** Four connected pillars of a team AI learning ecosystem: Live Team Workshops, Peer Show-and-Tell, Cross-Department Network, and IT Partner plus Existing Vendor Training.

### 36. Right-sizing AI licenses and token budgets
- **File:** `lead-cost-decision-tree.webp`
- **Where it goes:** Lead & Govern Module 5 ("Estimating AI Costs: Licenses, Seats & Metered Tokens").
- **Alt text:** Three-step AI cost decision ladder: Included Chat for everyone, Paid Seats for daily heavy users, and Metered Credits or Agents only for proven, high-volume tasks with hard spend caps.

### 37. From safe pilot to approved team tool
- **File:** `lead-it-connector-gate.webp`
- **Where it goes:** Lead & Govern Module 8 ("Working with IT: Connectors, Features & Business Cases").
- **Alt text:** Four-step IT approval path from Safe Sandbox Pilot and 1-Page Business Case through Scoped IT Connector Check to Approved Team Tool with a Kill-Switch.

### 38. Two-level AI maintenance
- **File:** `lead-ongoing-maintenance.webp`
- **Where it goes:** Lead & Govern Module 10 ("Ongoing Maintenance & Two-Level Governance (Preventing AI Sprawl)").
- **Alt text:** Two-level AI maintenance diagram pairing Team and Department Level responsibilities with Enterprise and Central IT responsibilities connected by a shared registry.

### 39. The solo agile AI loop
- **File:** `solo-agile-product-loop.webp`
- **Where it goes:** Folder-Based AI Tools Screen 3.2 ("The Solo Agile Sprint Loop") and AI Concepts Field Guide ("Product Thinking & Rapid Agile Loops with AI").
- **Alt text:** The Solo Agile AI Loop showing five clockwise steps for one owner directing an AI agent crew: 1. Spec One Slice, 2. Build Small, 3. Test and Validate, 4. Release and Log, and 5. Measure Next.

### 40. Audit embedded vendor AI
- **File:** `lead-embedded-ai-sweep.webp`
- **Where it goes:** Lead & Govern Module 6 ("Buying AI & Auditing Hidden AI Inside Existing Software").
- **Alt text:** Four steps to audit embedded vendor AI: list existing apps, check AI toggles, run 5-point check, and add 5 clauses.

### 41. Three governance lanes
- **File:** `lead-governance-lanes.webp`
- **Where it goes:** Lead & Govern Module 7 ("Practical Governance Lanes & Shadow AI Amnesty").
- **Alt text:** Three Governance Lanes matching approval speed to risk: Lane 1 Everyday Safe, Lane 2 Embedded Vendor, and Lane 3 Connected and Shared.

---

## Checks before an image is accepted

- Every word matches the list. No extra words, labels or numbers.
- No brand names, logos or faces.
- Colors are from the house palette only.
- Text is readable when the image is shown 640 pixels wide, which is roughly its size on a phone.
- The picture agrees with the screen it sits on. If a screen's wording changes later, the image has to be remade.
