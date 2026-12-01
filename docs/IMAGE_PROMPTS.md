# Image Prompts: Put AI to Work and Build Bigger Projects

Written 2026-11-30. Fifteen images for the two post-course sections, ready to
paste into Gemini (Neon). None of these files exist yet, and nothing on the site
refers to them. The site works without them: the Five Shifts ladder, the phase
strip and the "same idea, new name" table are drawn by the page.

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

Colours, and only these: deep teal (#2F6466), terracotta (#B5502F), ochre gold
(#C99A3B), soft sage teal (#4A9087), charcoal (#262626) for text, and off-white
(#FBF8F1) for the inside of boxes.

Shapes: rounded rectangles with a thick coloured outline (about 5 px) and an
off-white fill. Thick, simple arrows with rounded corners. Simple flat icons in
the same colours.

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

For the two hero images (1 and 10), use this instead of the paragraph on type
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

### 2. The Five Shifts
- **File:** `five-shifts-ladder.webp`
- **Where it goes:** Screen 0.1 (The Five Shifts), above the ladder the page draws.
- **Alt text:** A staircase of five steps, from The Analyst at the bottom to The Fleet at the top, with the role you play at each step.

```
A staircase of five wide steps rising from bottom left to top right. Each step
is a rounded box with a number, a title in bold capitals and one smaller line.
A small flat figure icon with no face stands on the top step. Step colours from
bottom to top: teal, ochre, terracotta, sage, teal.

Text on the image, exactly:
Headline: THE FIVE SHIFTS
Subtitle: Each step hands more of the work to AI. You stay in charge.
Step 1: THE ANALYST / You are the client
Step 2: THE ASSEMBLY LINE / You are the designer
Step 3: THE CONSULTING ENGAGEMENT / You are the engagement lead
Step 4: THE STANDING TEAM / You are the manager
Step 5: THE FLEET / You are the director
Bottom bar: Rule: Climb one step at a time. A human reads everything before it leaves.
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
box colours: teal, ochre, sage, terracotta.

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
- **Where it goes:** the home page, above the Put AI to Work and Build Bigger Projects cards.
- **Alt text:** A path through four stages: The Course, Put AI to Work, Build Bigger Projects, and a field guide that is coming later.

```
A gently winding path running left to right with four round stops along it, like
a simple trail map. Each stop has a rounded label box above or below it. The
first three stops are solid teal, ochre and terracotta. The fourth is drawn with
a dashed sage outline to show it is not built yet. Small flat icons at the
stops: a graduation cap, a briefcase, a folder with a gear, and an open book.

Text on the image, exactly:
Headline: WHERE THIS GOES
Subtitle: Four stages, each one handing you more of the wheel
Stop 1: THE COURSE / Learn the tools, step by step
Stop 2: PUT AI TO WORK / Hand real work to AI, in the tool you have
Stop 3: BUILD BIGGER PROJECTS / AI works in your files, on your own computer
Stop 4: THE FIELD GUIDE / Coming later
Bottom bar: Start anywhere you are comfortable. Each stage stands by itself.
```

---

## Checks before an image is accepted

- Every word matches the list. No extra words, labels or numbers.
- No brand names, logos or faces.
- Colours are from the house palette only.
- Text is readable when the image is shown 640 pixels wide, which is roughly its size on a phone.
- The picture agrees with the screen it sits on. If a screen's wording changes later, the image has to be remade.
