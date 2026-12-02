import fs from "node:fs";
import path from "node:path";
import { assetUrl } from "./assetUrl";
import type { WorkedExample } from "./types";

/**
 * Loads worked examples from public/examples/<id>.md at build time.
 * Each file starts with a small frontmatter block: title, intro, and (optionally) skill.
 */
export function loadAllExamples(): WorkedExample[] {
  const dir = path.join(process.cwd(), "public", "examples");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => {
      const id = name.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(dir, name), "utf8");
      const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
      const meta: Record<string, string> = {};
      if (match) {
        for (const line of match[1].split(/\r?\n/)) {
          const colon = line.indexOf(":");
          if (colon === -1) continue;
          meta[line.slice(0, colon).trim()] = line
            .slice(colon + 1)
            .trim()
            .replace(/^["']|["']$/g, "");
        }
      }
      return {
        id,
        title: meta.title || id,
        intro: meta.intro || "",
        skillSlug: meta.skill || undefined,
        bodyMarkdown: (match ? match[2] : raw).trim(),
        downloadUrl: assetUrl(`/examples/${name}`),
      };
    });
}
