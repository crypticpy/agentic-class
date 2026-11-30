# Claims and install-steps check

Checked 2026-11-29 against vendor documentation and primary sources. Each item gives: what the site says, what the source says, verdict, source(s), and the smallest wording change.

---

## 1. Unlicensed Copilot Chat limits callout (`src/components/AccessSelfCheck.tsx`)

**Site says:** "Heads up on unlicensed Copilot Chat limits (verified Nov 2026): Unlicensed Microsoft 365 Copilot Chat applies daily fair-use limits on complex reasoning and file uploads. If responses pause or switch to a lighter mode late in the day, it's a normal daily limit—not an outage." The link points to the Microsoft Learn training path, not to the limits page.

**Source says:**
- Microsoft Partner Center announcement "Copilot Chat: limits for users without a Microsoft 365 Copilot license" (dated Nov 4, 2026): Microsoft already uses fair-use limits for some features, "such as image generation". From Nov 2, 2026 (orgs with 2,000 or fewer seats) and Nov 9, 2026 (larger orgs), it is adding fair-use limits for "additional Copilot Chat features and capabilities". This applies to users without a license in commercial tenants, on web, desktop and mobile. Limits "can vary throughout the day". Reaching one is expected behavior. Users get an in-product notice "which shows when the feature will be available again". Responses already in progress are not interrupted. Microsoft does not publish the numbers.
- Microsoft Support "Limits for features in Microsoft Copilot Chat": same message. It says this "isn't an error or product malfunction", but it does not list which features are limited and does not mention reasoning or file uploads.

**Verdict: partly accurate.** "Fair-use limits" and "not an outage" are right. Three details are not supported by the sources:
- "Daily": Microsoft says the limits vary through the day and the notice shows when the feature returns. It never calls them daily limits.
- "Complex reasoning and file uploads": the only feature Microsoft names is image generation. The rest are just "additional Copilot Chat features".
- "Switch to a lighter mode": not described. Microsoft says a notice appears.

**Sources:**
- https://learn.microsoft.com/en-us/partner-center/announcements/2026-november
- https://support.microsoft.com/en-us/microsoft-365-copilot/standard-versus-priority-access-to-features-in-microsoft-365-copilot-chat

**Suggested wording:**
> Heads up on unlicensed Copilot Chat limits (verified Nov 2026): Unlicensed Microsoft 365 Copilot Chat applies fair-use limits to some features (such as image generation), and Microsoft is extending them to more features. If Copilot tells you a feature is paused, it's a normal usage limit—not an outage. The message shows when it will be available again.

Also consider pointing the "learn more" link at the Support limits page above instead of the training path.

---

## 2. Wharton "Playing Pretend" finding (Stage 4 `deepDiveBody`, `data/portal-content.ts`)

**Site says:** "Research from Wharton Generative AI Labs ('Playing Pretend') found that simply telling AI to 'act as an expert' does not reliably improve factual accuracy by itself. Where expert lenses do help is sharpening framing, perspective, and critique—especially when paired with explicit rubrics (like MECE logic checks, citation audits, and our AI Council rule requiring at least two concrete objections per reviewer)."

**Source says:** Technical report "Playing Pretend: Expert Personas Don't Improve Factual Accuracy" (Prompting Science Report 4; Basil, Shapiro, Shapiro, Mollick, Mollick, Meincke; Dec 7, 2025).
- It tested GPQA Diamond and MMLU-Pro on six OpenAI and Gemini models.
- Expert personas "do not reliably improve accuracy", and low-knowledge personas often hurt it.
- The authors say personas "may still be valuable" for context, shifting perspective, guiding thinking, and tone.
- They recommend focusing on "task-specific instructions rather than persona assignment".
- The report does **not** test critique or rubrics, and makes no claim that personas help critique.

**Verdict: partly accurate.** The first sentence is accurate. The second sentence presents the site's own advice as if it were a research finding: "where expert lenses do help is ... critique, especially when paired with explicit rubrics". The study did not measure that. The paper only says personas *may* help with perspective and tone.

**Source:** https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/

**Suggested wording:**
> Research from Wharton Generative AI Labs ('Playing Pretend') found that simply telling AI to 'act as an expert' does not reliably improve factual accuracy by itself. The authors suggest personas may still help with perspective and tone, and recommend clear task instructions instead. That's why we pair expert lenses with explicit rubrics (like MECE logic checks, citation audits, and our AI Council rule requiring at least two concrete objections per reviewer).

---

## 3. agentskills.io specification limits (AGENTS.md rule 4)

**Site says:** `name` is lowercase-hyphenated, matches the folder, and is ≤ 64 chars. `description` is 1–1,024 chars. The Markdown body is < 500 lines.

**Source says (agentskills.io/specification):**
- `name`: must be 1–64 characters. It may only contain lowercase letters, numbers and hyphens. It must not start or end with a hyphen, must not contain consecutive hyphens (`--`), and must match the parent directory name.
- `description`: must be 1–1024 characters and non-empty.
- Body: "Keep your main `SKILL.md` under 500 lines." This is a recommendation in the Progressive disclosure section, alongside "< 5000 tokens recommended" for instructions. The body section itself says "There are no format restrictions."

**Verdict: accurate**, with two small nuances:
1. The name rules also allow digits and ban leading, trailing and consecutive hyphens.
2. The 500-line limit is a recommendation, not a hard rule. The spec also suggests keeping instructions under about 5,000 tokens.

**Source:** https://agentskills.io/specification

**Suggested wording (AGENTS.md, optional):** "`name` matching folder, lowercase letters/numbers/hyphens (no leading, trailing or double hyphens), ≤ 64 chars; `description` 1–1,024 chars; Markdown body < 500 lines (spec recommendation)."

---

## 4. "Where do I put a downloaded SKILL.md file?" (`src/components/SkillsInventory.tsx`)

### 4a. Claude / Claude Cowork

**Site says:** "In Claude or Claude Cowork, open **Capabilities → Skills** (or your Project folder) and upload `SKILL.md` inside a folder named after the skill slug." It then says Claude loads the skill automatically when a request matches.

**Source says (Claude Help Center, "Use skills in Claude"):**
- Package your skill folder as a ZIP file.
- Go to **Customize > Skills**, click **+**, then **+ Create skill**, then **Upload a skill**, and upload the ZIP containing your skill folder.
- The folder name must match the skill name, and SKILL.md is required.
- Custom skills need code execution turned on (Settings > Capabilities: "Code execution and file creation", shown as "Create and edit files" in the newer layout).
- Skills are available on Free, Pro, Max, Ultra, Team and Enterprise plans.
- Skills uploaded this way are shared with Cowork.
- "Capabilities → Skills" is an older menu path, still quoted by some older guides.
- Uploading a single loose `.md` file, or putting it in a "Project folder", is not a documented install method.

**Verdict: partly accurate.** The idea (a folder named after the skill, loaded automatically) is right. The menu name is out of date, and the upload format is a ZIP of the folder, not the bare file.

**Sources:**
- https://support.claude.com/en/articles/12512180-use-skills-in-claude
- https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork

**Suggested wording for step 2:**
> 2. In Claude or Claude Cowork, open **Customize → Skills**, click **+ → Create skill → Upload a skill**, and upload a ZIP of a folder (named after the skill slug) that contains `SKILL.md`.

### 4b. Microsoft Copilot / Copilot Cowork

**Site says:** "In licensed Microsoft 365 Copilot / Copilot Cowork, open **Skills / Instructions** (or Agent Builder). Upload `SKILL.md` or paste its checklist steps directly into the skill instructions box." For unlicensed Copilot Chat, it says to use Copy as Prompt.

**Source says (Microsoft Learn, "Use Copilot Cowork", updated Nov 25–26, 2026):** There is no "Skills / Instructions" menu. Microsoft documents three ways to add a custom skill:
- **Upload:** on the **Plugins** page, select the arrow next to **Add**, choose **Upload**, and pick a `.md`, `.zip` or `.skill` file. The frontmatter must include `name` and `description`.
- **OneDrive:** place the file at `/Documents/Cowork/skills/<skill-name>/SKILL.md`. Cowork finds it automatically at the start of each session.
- **Guided:** **Plugins > Add > New skill**.

Other details from the same page:
- Limits: up to 50 custom skills, 1 MB per SKILL.md, and 20 companion files / 10 MB per skill.
- Custom skills are not supported in Cowork on mobile.
- The page only documents skills inside Cowork. It does not describe a SKILL.md upload in regular licensed Copilot Chat.
- Agent Builder still lets you paste instructions, so "paste into Agent Builder" works as a fallback. I did not verify that Agent Builder accepts SKILL.md files directly.

**Verdict: partly accurate / wrong on the menu name.** "Upload SKILL.md" is right for Copilot Cowork, but it lives under **Plugins → Add → Upload**, not "Skills / Instructions". The Copy as Prompt advice for unlicensed users is fine.

**Source:** https://learn.microsoft.com/en-us/copilot/cowork/use-cowork

**Suggested wording:**
> 1. In Microsoft 365 Copilot Cowork, open **Plugins**, select the arrow next to **Add**, and choose **Upload** (or save it to OneDrive at `Documents/Cowork/skills/<skill-name>/SKILL.md`).
> 2. Pick the downloaded `SKILL.md`. In regular licensed Copilot, you can instead paste its checklist steps into Agent Builder's instructions box.

### 4c. Antigravity / Codex / Cursor

**Site says:** Place the file at `.agents/skills/<skill-name>/SKILL.md` inside your workspace. Keep the folder name identical to `name:`. The agent discovers the skill automatically.

**Source says:**
- **Google Antigravity docs:** the workspace location is `<workspace-root>/.agents/skills/<skill-folder>/` (App, CLI, IDE). The global location is `~/.gemini/config/skills/`. The older `.agent/skills` still works for backward compatibility. In Antigravity, `name` is optional and defaults to the folder name.
- **OpenAI Codex docs:** repo skills go in `$CWD/.agents/skills`, parent folders, and `$REPO_ROOT/.agents/skills`. User skills go in `$HOME/.agents/skills`. The docs do not require the folder name to match `name`, but matching does no harm. If a skill doesn't appear, the troubleshooting advice is to restart Codex.
- **Cursor docs:** project skills go in `.agents/skills/` or `.cursor/skills/`. User skills go in `~/.agents/skills/` or `~/.cursor/skills/`. `name` "must match the parent folder name". Cursor discovers skills automatically.

**Verdict: accurate.**

**Sources:**
- https://antigravity.google/docs/skills
- https://learn.chatgpt.com/docs/build-skills (developers.openai.com/codex/skills redirects here)
- https://cursor.com/docs/skills

**Suggested wording:** no change needed. Optionally add to step 3: "(restart the app if it doesn't show up)".

---

## 5. Tool names in Tier 1–4 `examples` (`data/portal-content.ts`)

| Name used on site | Status | Source |
|---|---|---|
| Unlicensed Microsoft 365 Copilot Chat | Real. Microsoft's labels are "Copilot Chat (Basic)" / "M365 Copilot (Basic)" | MS Support / Partner Center pages above |
| free ChatGPT, Claude, Gemini | Real | chatgpt.com/pricing; support.claude.com |
| **Microsoft 365 Copilot Notebooks** | **Renamed.** Microsoft Support: "Copilot Notebooks is now called Copilot Workspaces" (phased rollout from late Oct 2026). Microsoft now splits this into **Projects** (your own work) and **Workspaces** (group work). Some tenants may still see "Notebooks" during the rollout | https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces |
| Google NotebookLM | Real | (well-known current product; not re-checked in depth) |
| ChatGPT Projects | Real. Projects are available on all plans, including Free | https://help.openai.com/en/articles/6825453-chatgpt-release-notes |
| Claude Projects | Real | https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects |
| Licensed Microsoft 365 Copilot | Real | MS Learn |
| Claude Pro / Team | Real. Current plans: Free, Pro, Max, Ultra, Team, Enterprise | https://support.claude.com/en/articles/12512180-use-skills-in-claude |
| ChatGPT Plus / Enterprise | Real. Current plans: Free, Go, Plus, Pro, Business, Enterprise | https://chatgpt.com/pricing/ |
| Microsoft Copilot Cowork | Real. MS Learn calls it "Microsoft Copilot Cowork" | https://learn.microsoft.com/en-us/copilot/cowork/use-cowork |
| Claude Cowork | Real. It needs a paid plan | https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork |
| Codex | Real (OpenAI Codex) | https://learn.chatgpt.com/docs/build-skills |
| Google Antigravity | Real | https://antigravity.google/docs/skills |
| Lovable / Cursor | Real | cursor.com/docs/skills (Lovable: well-known current product, not re-checked in depth) |

**Verdict: mostly accurate.** The one exception is "Microsoft 365 Copilot Notebooks", which Microsoft has renamed Copilot Workspaces (and Projects).

**Suggested wording for Tier 2:**
> "Microsoft Copilot Workspaces (formerly Copilot Notebooks), Google NotebookLM, ChatGPT Projects, Claude Projects"

The same rename affects other places that say "Copilot Notebooks", such as Path A lesson a-2/a-3 and the two Notebooks videos. These were not edited, as instructed.

---

## Could not verify
- Whether Microsoft's unnamed "additional Copilot Chat features" include reasoning or file uploads. Microsoft does not list them.
- Whether Agent Builder in regular licensed Microsoft 365 Copilot accepts a SKILL.md upload directly.
- Whether the Claude desktop "Project folder" route mentioned on the site loads skills. It is not documented.
