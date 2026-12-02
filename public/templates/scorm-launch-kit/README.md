# SCORM 1.2 LMS Launch Kit (1-Page Admin Guide)

> **What This Kit Does:** Keeps your agency's **Getting Started with AI at Work** portal completely zero-login while still letting staff launch it from your Learning Management System (LMS) and log a standard **Completed** record. No database, SSO integration, or learner PII leaves your LMS.

---

## What Is Inside This Folder

| File | Purpose |
| --- | --- |
| `index.html` | Lightweight SCORM 1.2 launcher page. Connects to `window.API` / `window.parent.API`, opens your portal in a new tab, and records `cmi.core.lesson_status = "completed"` when the learner confirms completion. |
| `imsmanifest.xml` | Standard minimal SCORM 1.2 manifest referencing `index.html`. |
| `scorm-launch-wrapper.zip` | Ready-to-upload SCORM 1.2 package containing `imsmanifest.xml` and `index.html` at the ZIP root. |

---

## Step 1: Point the Launcher to Your Portal URL (2 Minutes)

1. Open `index.html` in any plain text editor (Notepad, TextEdit, or VS Code).
2. Find this single line inside `<script>`:
   ```js
   var PORTAL_URL = "https://YOUR-PORTAL-URL.example.org/learn";
   ```
3. Replace the placeholder URL with your hosted portal address (for example, `https://ai-playbook.youragency.gov/learn` or a specific route such as `/projects` or `/field-guide`).
4. Save `index.html`.
5. Re-zip **only** `imsmanifest.xml` and `index.html` directly at the root of `scorm-launch-wrapper.zip` (do not wrap them inside an extra nested subfolder, or most LMS uploaders will report "missing imsmanifest.xml").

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
3. Under **Appearance**, choose **Current window** or **New window**; under **Activity completion**, set **Require status: Completed**.
4. Save and test with a non-admin Student role (Moodle does not always store completion for Admin preview clicks).

### Canvas LMS
1. Ensure the **SCORM** menu item is enabled under **Course Settings > Navigation**.
2. Open **SCORM** in the left course menu, select **Upload**, and choose `scorm-launch-wrapper.zip`.
3. Choose **Import as ungraded assignment** (or **graded assignment** set to Complete/Incomplete, 0 or 1 point).
4. Publish the assignment and verify in **Student View** that clicking **Confirm Completion & Record in LMS** marks it complete.

---

## Quick Troubleshooting
* **"Missing imsmanifest.xml" on upload:** Make sure you selected both files (`imsmanifest.xml` and `index.html`) directly and zipped them, rather than zipping the parent folder.
* **Portal tab blocked by browser:** Instruct learners to click the teal **Open Learning Portal (New Tab)** button directly (user-initiated clicks bypass pop-up blockers).
* **Status stuck on In Progress:** Confirm the learner returned to the LMS launcher tab and clicked **Confirm Completion & Record in LMS** before closing the LMS window.
