# SCORM 1.2 LMS Launch Kit (1-Page Admin Guide)

> **What This Kit Does:** Keeps **Getting Started with AI at Work** completely zero-login while still letting staff launch it from your Learning Management System (LMS) and log a standard **Completed** record. No database, SSO integration, or learner PII leaves your LMS. Works **out of the box** against the live public portal (`https://agentic-class-coral.vercel.app/learn`) or can be pointed at your own agency fork in one line.
>
> **Who Does What:** Your LMS administrator uploads this package once. Learners never touch these files; they just open the course in your LMS.
>
> **Completion Is Self-Reported:** The LMS records **Completed** when a learner clicks **Confirm Completion & Record in LMS**. The launcher cannot see which lessons someone finished on the playbook site, so treat the record as an honor-system attendance mark, not a test score.

---

## What Is Inside This Package

| File | Purpose |
| --- | --- |
| `index.html` | Lightweight SCORM 1.2 launcher page. Connects to `window.API` / `window.parent.API`, opens the portal in a new tab, and records `cmi.core.lesson_status = "completed"` when the learner confirms completion. |
| `imsmanifest.xml` | Standard minimal SCORM 1.2 manifest referencing `index.html`. |
| `README.md` | This 1-page setup and LMS upload reference. |
| `scorm-launch-wrapper.zip` | Ready-to-upload SCORM 1.2 package containing `imsmanifest.xml`, `index.html`, and `README.md` at the ZIP root. |

---

## Step 1: Upload Directly or Point to Your Agency Fork (Optional)

### Option A: Use Out of the Box (Zero Edits)
`scorm-launch-wrapper.zip` is pre-configured to launch `https://agentic-class-coral.vercel.app/learn`. You can upload `scorm-launch-wrapper.zip` directly to your LMS right now with zero broken links.

*Tip:* If your LMS lets you append launch query parameters, `index.html` also accepts `?portal=https://ai-playbook.youragency.gov/learn` (validated to `https://` URLs only) without editing any files.

### Option B: Point `DEFAULT_PORTAL_URL` to a Custom Agency Fork (1 Line)
1. Open `index.html` in any plain text editor (Notepad, TextEdit, or VS Code).
2. Find this single line inside `<script>`:
   ```js
   var DEFAULT_PORTAL_URL = "https://agentic-class-coral.vercel.app/learn";
   ```
3. Replace that URL with your hosted fork address (for example, `https://ai-playbook.youragency.gov/learn` or a specific route such as `/projects` or `/field-guide`).
4. Save `index.html`.
5. Rebuild the ZIP: select **only** `imsmanifest.xml`, `index.html`, and `README.md` and zip those three files together (in Windows, right-click > **Send to > Compressed (zipped) folder**; on a Mac, right-click > **Compress 3 Items**). Keep them at the top of the ZIP, not inside an extra folder, or most LMS uploaders will report "missing imsmanifest.xml". *(If you maintain your own copy of the playbook's project files, `node scripts/build-template-bundles.mjs` from the project folder does the same thing.)*

---

## Step 2: Upload to Your LMS

### Workday Learning
1. Go to **Create Digital Course** (or **Manage Media / Learning Content**).
2. Choose **Upload Content** and select `scorm-launch-wrapper.zip` with package type **SCORM 1.2**.
3. Set launch behavior to **Open in New Window** (recommended so pop-up blockers do not interrupt the portal link).
4. Set completion criteria to **Completion Status = Completed**, assign to your pilot group, and test with one learner account.

### Cornerstone OnDemand (CSOD)
1. Go to **Admin > Tools > Learning > Content Uploader**.
2. Select **SCORM 1.2**, upload `scorm-launch-wrapper.zip`, and give the course a plain title (for example, *Getting Started with AI at Work*).
3. In **Course Catalog / Online Class Settings**, enable **Launch in New Window** and confirm completion tracking reads `cmi.core.lesson_status`.
4. Preview via a test transcript to verify status changes from `In Progress` (`incomplete`) to `Completed`.

### Moodle
1. Open your course, turn **Edit mode** on, and select **Add an activity or resource > SCORM package**.
2. Drag `scorm-launch-wrapper.zip` into the **Package file** box.
3. Under **Appearance**, set **Display package** to **New window** (so learners can switch back to the launcher and confirm completion); under **Activity completion**, set **Require status: Completed**.
4. Save and test with a non-admin Student role (Moodle does not always store completion for Admin preview clicks).

### Canvas LMS
1. Ensure the **SCORM** menu item is enabled under **Course Settings > Navigation**.
2. Open **SCORM** in the left course menu, select **Upload**, and choose `scorm-launch-wrapper.zip`.
3. Choose **Import as ungraded assignment** (or **graded assignment** set to Complete/Incomplete, 0 or 1 point).
4. Publish the assignment and verify in **Student View** that clicking **Confirm Completion & Record in LMS** marks it complete.

---

## Quick Troubleshooting
* **"Missing imsmanifest.xml" on upload:** Make sure you selected all three files (`imsmanifest.xml`, `index.html`, and `README.md`) directly and zipped them, rather than zipping the parent folder.
* **Portal tab blocked by browser:** Instruct learners to click the teal **Open Learning Portal (New Tab)** button directly (user-initiated clicks bypass pop-up blockers).
* **Status stuck on In Progress:** Confirm the learner returned to the LMS launcher tab and clicked **Confirm Completion & Record in LMS** before closing the LMS window.
