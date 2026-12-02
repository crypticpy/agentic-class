import fs from "node:fs";
import path from "node:path";

/** Loads all ready-to-use Markdown templates from public/templates/<slug>.md at build time. */
export function loadAllTemplates(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "templates");
  if (!fs.existsSync(dir)) return {};

  const out: Record<string, string> = {};
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".md")) continue;
    const slug = file.slice(0, -".md".length);
    out[slug] = fs.readFileSync(path.join(dir, file), "utf8").trim();
  }
  return out;
}
