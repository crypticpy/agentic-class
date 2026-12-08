"use client";

import { useEffect, useState } from "react";
import platformMapData from "@data/platform-map.json";
import type { PlatformId, PlatformMap } from "@/lib/types";

const PLATFORM_MAP = platformMapData as unknown as PlatformMap;
const SAVED_CHECKLIST = PLATFORM_MAP.capabilities["saved-checklist"];

type InstallTool = PlatformId | "antigravity";

const TIER_LABEL = {
  yes: "Free",
  limited: "Free, with limits",
  no: "Paid plan",
} as const;

const TOOL_TABS: { id: InstallTool; label: string }[] = [
  { id: "claude", label: "Claude" },
  { id: "copilot", label: "Microsoft Copilot" },
  { id: "chatgpt", label: "ChatGPT" },
  { id: "gemini", label: "Google Gemini" },
  { id: "antigravity", label: "Folder / Builder Tools (Advanced)" },
];

function tierLabel(tool: InstallTool): string {
  if (tool === "antigravity") return "Antigravity / Codex / Cursor";
  const feature = SAVED_CHECKLIST?.[tool];
  return feature ? TIER_LABEL[feature.freeTier] : "";
}

const badgeGreen =
  "mr-1.5 inline-block rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-green-ink)]";
const badgeAmber =
  "mr-1.5 inline-block rounded-full bg-[var(--bg-amber-tint)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-yellow-ink)]";
const codeClass = "font-mono text-xs";

/**
 * "Where do I put a downloaded SKILL.md file?" panel. Plan labels come from
 * data/platform-map.json (saved-checklist) so they match the rest of the site.
 */
export function SkillInstallGuide({
  platform,
}: {
  platform: PlatformId | null;
}) {
  const [installTool, setInstallTool] = useState<InstallTool>("claude");

  useEffect(() => {
    if (platform) setInstallTool(platform);
  }, [platform]);

  const feature = installTool === "antigravity" ? null : SAVED_CHECKLIST?.[installTool];

  return (
    <div className="mt-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap gap-2">
        {TOOL_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setInstallTool(t.id)}
            aria-pressed={installTool === t.id}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              installTool === t.id
                ? "bg-[var(--accent-teal)] text-white"
                : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <span>{t.label}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                installTool === t.id
                  ? "bg-white/20 text-white"
                  : "bg-[var(--bg-surface)] text-[var(--ink-muted)]"
              }`}
            >
              {tierLabel(t.id)}
            </span>
          </button>
        ))}
      </div>

      {feature && (
        <p className="mt-3.5 rounded-xl bg-[var(--bg-canvas)] px-3 py-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          <strong className="text-[var(--ink-primary)]">Which plans:</strong>{" "}
          {feature.planNote}. (Checked {PLATFORM_MAP.checkedOn}.)
        </p>
      )}

      <ol className="mt-3.5 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {installTool === "claude" && (
          <>
            <li>
              <span className={badgeGreen}>All plans</span>
              First turn on{" "}
              <strong>Settings → Capabilities → Create and edit files</strong>{" "}
              (required for Skills to run; on a work plan, your organization
              admin must also leave user-made skills enabled).
            </li>
            <li>
              1. Click <strong>ZIP Bundle</strong> under &ldquo;Save for
              reuse&rdquo; on any card to download{" "}
              <code className={codeClass}>&lt;slug&gt;.zip</code> (already
              packaged with{" "}
              <code className={codeClass}>&lt;slug&gt;/SKILL.md</code> inside).
            </li>
            <li>
              2. Open{" "}
              <strong>
                Customize → Skills → + → Create skill → Upload a skill
              </strong>{" "}
              and upload that ZIP file directly (Claude expects a ZIP folder,
              not a lone <code className={codeClass}>.md</code> file).
            </li>
            <li>
              3. Chat normally. Claude loads the checklist automatically
              whenever your request matches its description.
            </li>
          </>
        )}
        {installTool === "copilot" && (
          <>
            <li>
              <span className={badgeGreen}>Free Copilot Chat</span>
              Click <strong>Copy as Prompt</strong> and paste straight into
              chat, or open <strong>Agents → Create agent</strong> (simple
              agents are free with work Copilot Chat) and paste the checklist
              into the instructions box.
            </li>
            <li>
              <span className={badgeAmber}>Paid M365 Copilot Cowork</span>
              Requires a paid Microsoft 365 Copilot license plus IT activation
              of Cowork. Open{" "}
              <strong>Cowork → Plugins → Skills → Add → Upload skill</strong>{" "}
              and upload either the downloaded <strong>ZIP Bundle</strong> (
              <code className={codeClass}>.zip</code>) or{" "}
              <code className={codeClass}>SKILL.md</code> file.
            </li>
          </>
        )}
        {installTool === "chatgpt" && (
          <>
            <li>
              <span className={badgeGreen}>Free &amp; Personal Plans</span>
              Best option: open{" "}
              <strong>
                Sidebar → Projects → + New project → Project instructions
              </strong>{" "}
              and paste the checklist there (do <em>not</em> paste single-task
              checklists into global <strong>Settings → Personalization</strong>,
              because that affects every unrelated chat). You can also click{" "}
              <strong>Copy as Prompt</strong> in any normal chat. Custom GPTs
              retire on December 11, 2026, so do not start new checklists there.
            </li>
            <li>
              <span className={badgeAmber}>
                Business, Enterprise, Healthcare &amp; Edu
              </span>
              Open <strong>Sidebar → Plugins → Skills → Add → Upload</strong>{" "}
              and upload the <strong>ZIP Bundle</strong> (
              <code className={codeClass}>.zip</code> file). If the upload
              screen only takes a single file, upload the{" "}
              <code className={codeClass}>SKILL.md</code> download instead.
            </li>
          </>
        )}
        {installTool === "gemini" && (
          <>
            <li>
              <span className={badgeGreen}>Signed-in adults (18+)</span>
              Click <strong>SKILL.md</strong> under &ldquo;Save for reuse&rdquo;
              on any card. Your browser saves the file as{" "}
              <code className={codeClass}>&lt;slug&gt;-SKILL.md</code> so
              multiple downloads do not overwrite each other.
            </li>
            <li>
              1. At <code className={codeClass}>gemini.google.com</code> (web or
              Mac app), open{" "}
              <strong>Customize → Skills → Create → Upload</strong> and pick
              that file directly (the ZIP Bundle works too).
            </li>
            <li>
              2. Call your saved skill inside any chat by typing{" "}
              <code className={codeClass}>/</code> or{" "}
              <code className={codeClass}>@</code> followed by its name. (Note:
              if you ever move that file into a local folder tool like{" "}
              <code className={codeClass}>.claude/skills/&lt;name&gt;/</code> or{" "}
              <code className={codeClass}>.agents/skills/&lt;name&gt;/</code>,
              rename it back to <code className={codeClass}>SKILL.md</code>.)
            </li>
            <li>
              3. On a phone, or if Skills is not visible yet on your account,
              click <strong>Copy as Prompt</strong> and paste into chat
              instead.
            </li>
          </>
        )}
        {installTool === "antigravity" && (
          <>
            <li>
              <span className="mr-1.5 inline-block rounded-full bg-[var(--bg-sage-tint)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-teal-dark)]">
                Advanced · Local Folder Tools
              </span>
              For Antigravity, OpenAI Codex, Claude Code, or Cursor, unzip the{" "}
              <strong>ZIP Bundle</strong> (or download{" "}
              <code className={codeClass}>&lt;slug&gt;-SKILL.md</code> and
              rename it to <code className={codeClass}>SKILL.md</code>) so it
              lives at{" "}
              <code className={codeClass}>.agents/skills/&lt;slug&gt;/SKILL.md</code>{" "}
              or{" "}
              <code className={codeClass}>.claude/skills/&lt;slug&gt;/SKILL.md</code>
              .
            </li>
            <li>
              1. Keep the folder name identical to the{" "}
              <code className={codeClass}>name:</code> field at the top of the
              file.
            </li>
            <li>
              2. Your coding or folder agent automatically discovers and
              triggers the skill when relevant.
            </li>
          </>
        )}
      </ol>

      <p className="mt-3.5 border-t border-[var(--border-subtle)] pt-3 text-[11px] leading-relaxed text-[var(--ink-muted)]">
        Every download follows the open{" "}
        <a
          href="https://agentskills.io/specification"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4"
        >
          agentskills.io
        </a>{" "}
        file format, so the same file works in any tool that supports Skills.
      </p>
    </div>
  );
}
