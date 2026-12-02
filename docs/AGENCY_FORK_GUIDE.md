# Agency and Team Fork Guide (10-Minute Setup)

Any city, county, nonprofit, school district, library, or company can publish its own copy of **Getting Started with AI at Work** in about 10 minutes.

This setup uses **GitHub Repository Variables** instead of editing tracked code files. Your organization name, approved tools, IT contact link, and policy link appear in a calm banner at the top of the portal, while your fork stays clean so you can click **Sync fork** anytime to pull in new lessons and checklists with zero merge conflicts.

> **Security Note:** Never put private intranet-only URLs, internal-only email addresses, or confidential policy links into a **public** GitHub fork. Everything configured through `ORG_*` variables is compiled into the published static site (`NEXT_PUBLIC_ORG_*`) and can be viewed by anyone who can open the site. If you need to share private internal links or internal contact addresses, host the portal in a **private repository** or on your own internal web hosting.

---

## What You Need Before You Start

- A free GitHub account (or your organization's GitHub account).
- About 10 minutes.
- Optional: your organization's name, list of approved AI tools, and public-safe links for IT support or AI guidance.

---

## Step 1: Fork the Repository (1 Minute)

1. Open this repository on GitHub.
2. Click **Fork** in the top-right corner.
3. Choose your personal or organization account as the owner and click **Create fork**.

---

## Step 2: Turn On GitHub Pages via GitHub Actions (2 Minutes)

1. In your forked repository, open **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

This repository already includes `.github/workflows/deploy-pages.yml`, which automatically builds and publishes the static portal whenever you push to `main` or trigger the workflow manually.

---

## Step 3: Add Optional Organization Variables (4 Minutes)

Adding these variables keeps your customization completely outside of git history so future upstream updates never clash with your settings.

1. In your forked repository, go to **Settings > Secrets and variables > Actions**.
2. Click the **Variables** tab (not Secrets, since these values are displayed on the site).
3. Click **New repository variable** for each setting you want to show:

| Variable Name | Required? | Plain-Language Purpose | Example Value |
| --- | --- | --- | --- |
| `ORG_NAME` | Yes (to show banner) | Enables the organization banner and displays `Configured for <Name>`. Leave blank to keep the banner hidden. | `City of Riverview` |
| `ORG_APPROVED_TOOLS` | Optional | Comma-separated list of AI tools your staff are cleared to use. | `Microsoft 365 Copilot, ChatGPT Enterprise` |
| `ORG_IT_LABEL` | Optional | Short clickable label for your IT support link (defaults to `IT Contact` if `ORG_IT_URL` is set). | `IT Help Desk` |
| `ORG_IT_URL` | Optional | Link to your IT help page or support email. Only `https://` and `mailto:` links are accepted. | `https://portal.riverview.example/it-help` |
| `ORG_POLICY_URL` | Optional | Link to your organization's AI use policy (shown as `Internal AI Policy`). Only `https://` and `mailto:` links are accepted. | `https://portal.riverview.example/ai-policy` |
| `ORG_NOTE` | Optional | One short reminder line displayed under the banner row. | `Use approved work accounts for internal drafts. Check with IT before uploading restricted records.` |

You can also view a sample reference file at [`data/org-profile.example.json`](../data/org-profile.example.json).

---

## Step 4: Publish Your Portal (2 Minutes)

1. In your forked repository, open the **Actions** tab.
2. If GitHub prompts you to enable workflows on a fork, click **I understand my workflows, go ahead and enable them**.
3. Click **Deploy to GitHub Pages** in the left sidebar.
4. Click **Run workflow** (branch: `main`) and wait about 1 to 2 minutes for the build and deploy jobs to turn green.
5. Open your published URL shown in the deploy job (for example, `https://<your-org>.github.io/<repo-name>/`).

You should see a subtle sage banner right beneath the top navigation bar showing `Configured for <Your Organization>`, your approved tools, and any links or note you set.

---

## Step 5: Pull Future Updates Without Merge Conflicts (1 Minute)

Because your settings live in GitHub Repository Variables rather than edited source files:

1. Open your fork's main page on GitHub.
2. Click **Sync fork** and choose **Update branch**.
3. The **Deploy to GitHub Pages** workflow runs automatically and republishes the updated lessons while keeping your organization banner intact.

---

## Optional: Previewing Locally on Your Computer

If you want to test your organization banner on your own computer before publishing:

1. Copy the values you want into a local `.env.local` file (already listed in `.gitignore`):

```bash
NEXT_PUBLIC_ORG_NAME="City of Riverview"
NEXT_PUBLIC_ORG_APPROVED_TOOLS="Microsoft 365 Copilot, ChatGPT Enterprise"
NEXT_PUBLIC_ORG_IT_LABEL="IT Help Desk"
NEXT_PUBLIC_ORG_IT_URL="https://portal.riverview.example/it-help"
NEXT_PUBLIC_ORG_POLICY_URL="https://portal.riverview.example/ai-policy"
NEXT_PUBLIC_ORG_NOTE="Use approved work accounts for internal drafts."
```

2. Run `npm install` and `npm run dev`.
3. Open `http://localhost:3000` to check the banner.

If you keep a local JSON copy for planning or internal handoff, save it as `data/org-profile.local.json`. That filename is ignored by git so it will not be committed accidentally.

---

## Troubleshooting

- **The banner does not appear after adding variables:** Re-run the **Deploy to GitHub Pages** workflow from the **Actions** tab. Variables are read during the build step, so changing a variable requires a fresh workflow run.
- **A link is missing from the banner:** Check that `ORG_IT_URL` or `ORG_POLICY_URL` begins with `https://` or `mailto:`. Links with `http://` or other schemes are ignored for safety.
- **Need to remove the banner:** Delete the `ORG_NAME` repository variable and re-run **Deploy to GitHub Pages**. When `ORG_NAME` is empty, the portal renders zero extra banner elements.
