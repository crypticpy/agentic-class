#!/usr/bin/env node
/**
 * Deterministic template bundle builder for Getting Started with AI at Work.
 *
 * Generates:
 *  1. public/templates/scorm-launch-kit/scorm-launch-wrapper.zip
 *     (imsmanifest.xml + index.html + README.md at ZIP root for SCORM 1.2 LMS upload)
 *  2. public/templates/leader-templates-bundle.zip
 *     (README-START-HERE.html + all 13 printable HTML templates + all 13 Markdown sources
 *      + 6 Spanish handouts (.html + .md) under espanol/ + pilot-value-tracker.csv)
 *
 * Zero external dependencies; uses Node built-in zlib + deterministic DOS timestamps.
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = process.cwd();
const templatesDir = path.join(root, "public", "templates");
const scormDir = path.join(templatesDir, "scorm-launch-kit");

// Fixed deterministic DOS timestamp: 2026-01-01 00:00:00
const FIXED_DOS_TIME = 0x0000;
const FIXED_DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;

// Standard IEEE 802.3 CRC32 lookup table
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/**
 * Create a deterministic ZIP buffer from an array of { name: string, data: Buffer }.
 * Entries are sorted lexicographically by name so repeated runs are byte-for-byte identical.
 */
function buildDeterministicZip(entries) {
  const sorted = [...entries].sort((a, b) => a.name.localeCompare(b.name));
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of sorted) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, "/"), "utf8");
    const rawBuf = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, "utf8");
    const compressedBuf = zlib.deflateRawSync(rawBuf, { level: 9 });
    const useDeflate = compressedBuf.length < rawBuf.length;
    const bodyBuf = useDeflate ? compressedBuf : rawBuf;
    const method = useDeflate ? 8 : 0;
    const checksum = crc32(rawBuf);

    // Local file header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // version needed
    localHeader.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(FIXED_DOS_TIME, 10);
    localHeader.writeUInt16LE(FIXED_DOS_DATE, 12);
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(bodyBuf.length, 18);
    localHeader.writeUInt32LE(rawBuf.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, bodyBuf);

    // Central directory header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4); // version made by
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0x0800, 8); // UTF-8 flag
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(FIXED_DOS_TIME, 12);
    centralHeader.writeUInt16LE(FIXED_DOS_DATE, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(bodyBuf.length, 20);
    centralHeader.writeUInt32LE(rawBuf.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30); // extra length
    centralHeader.writeUInt16LE(0, 32); // comment length
    centralHeader.writeUInt16LE(0, 34); // disk start
    centralHeader.writeUInt16LE(0, 36); // internal attrs
    centralHeader.writeUInt32LE(0, 38); // external attrs
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + bodyBuf.length;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(sorted.length, 8);
  eocd.writeUInt16LE(sorted.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirBuf, eocd]);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInline(raw) {
  const codeSlots = [];
  let text = raw.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeSlots.length;
    codeSlots.push(`<code>${escapeHtml(code)}</code>`);
    return `@@CODE_${idx}@@`;
  });

  text = escapeHtml(text);

  // Markdown links [label](https://...)
  text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, label, url) => {
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });

  // Bold then italic
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  // Restore inline code
  text = text.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeSlots[Number(idx)]);

  return text;
}

function parseTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTableSeparator(line) {
  const trimmed = line.trim();
  if (!trimmed.includes("|") || !trimmed.includes("-")) return false;
  return /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(trimmed);
}

/**
 * Convert clean Markdown (headings, paragraphs, blockquotes, tables, checklists, lists, code blocks, rules)
 * into semantic HTML.
 */
function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip blank lines
    if (!line.trim()) {
      i++;
      continue;
    }

    // Fenced code block
    if (/^```/.test(line.trim())) {
      i++;
      const codeLines = [];
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      out.push("<hr />");
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      out.push(`<h${level}>${renderInline(headingMatch[2].trim())}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote (supports nested markdown inside quote)
    if (/^>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      out.push(`<blockquote>${markdownToHtml(quoteLines.join("\n"))}</blockquote>`);
      continue;
    }

    // Pipe table
    if (
      line.trim().startsWith("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = parseTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseTableRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      out.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered or checklist list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      let isChecklist = false;
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const rawItem = lines[i].replace(/^\s*[-*]\s+/, "");
        const cbMatch = rawItem.match(/^\[( |x|X)\]\s+(.*)$/);
        if (cbMatch) {
          isChecklist = true;
          const checked = cbMatch[1].toLowerCase() === "x" ? " checked" : "";
          items.push(
            `<li class="check-item"><label><input type="checkbox"${checked} /> <span>${renderInline(cbMatch[2])}</span></label></li>`
          );
        } else {
          items.push(`<li>${renderInline(rawItem)}</li>`);
        }
        i++;
      }
      out.push(`<ul${isChecklist ? ' class="checklist"' : ""}>${items.join("")}</ul>`);
      continue;
    }

    // Ordered list (supports indented sub-bullets inside an item)
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const mainText = lines[i].replace(/^\s*\d+\.\s+/, "");
        i++;
        const subItems = [];
        while (i < lines.length && /^\s{2,}[-*]\s+/.test(lines[i])) {
          subItems.push(`<li>${renderInline(lines[i].replace(/^\s+[-*]\s+/, ""))}</li>`);
          i++;
        }
        const subHtml = subItems.length > 0 ? `<ul>${subItems.join("")}</ul>` : "";
        items.push(`<li>${renderInline(mainText)}${subHtml}</li>`);
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    // Regular paragraph (handles trailing two-space hard line breaks)
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^```/.test(lines[i].trim()) &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^#{1,4}\s+/.test(lines[i]) &&
      !/^>\s?/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !(lines[i].trim().startsWith("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    const paraHtml = paraLines
      .map((l, idx) => {
        const hasBreak = /\s{2}$/.test(l) && idx < paraLines.length - 1;
        return renderInline(l.trim()) + (hasBreak ? "<br />" : "");
      })
      .join(" ");
    out.push(`<p>${paraHtml}</p>`);
  }

  return out.join("\n");
}

const SHARED_CSS = `
  :root {
    --bg-canvas: #faf7f2;
    --bg-surface: #ffffff;
    --bg-warm-tint: #f3ede2;
    --bg-sage-tint: #ebf3f2;
    --ink-primary: #1f2421;
    --ink-secondary: #434b46;
    --ink-muted: #555d58;
    --accent-teal: #245c5e;
    --accent-terracotta: #a6462e;
    --border-subtle: #e5ddd0;
    --border-strong: #cfc2ad;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 2rem 1.25rem 3.5rem;
    background: var(--bg-canvas);
    color: var(--ink-primary);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    line-height: 1.65;
    font-size: 15.5px;
  }
  .page {
    max-width: 860px;
    margin: 0 auto;
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 16px;
    padding: 2.25rem 2.5rem;
    box-shadow: 0 2px 10px rgba(31, 36, 33, 0.04);
  }
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-subtle);
    font-size: 0.88rem;
    color: var(--ink-muted);
  }
  .toolbar-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .btn {
    display: inline-block;
    cursor: pointer;
    border: 1px solid var(--border-strong);
    background: var(--bg-warm-tint);
    color: var(--ink-primary);
    border-radius: 999px;
    padding: 0.45rem 0.95rem;
    font-size: 0.86rem;
    font-weight: 600;
    text-decoration: none;
  }
  .btn-primary {
    background: var(--accent-teal);
    border-color: var(--accent-teal);
    color: #ffffff;
  }
  h1, h2, h3, h4 {
    font-family: Georgia, "Times New Roman", serif;
    color: var(--ink-primary);
    line-height: 1.28;
    letter-spacing: -0.01em;
  }
  h1 { font-size: 1.85rem; margin: 0 0 1rem; }
  h2 { font-size: 1.32rem; margin: 1.9rem 0 0.7rem; color: var(--accent-teal); }
  h3 { font-size: 1.08rem; margin: 1.35rem 0 0.5rem; color: var(--accent-terracotta); }
  p { margin: 0 0 0.85rem; color: var(--ink-secondary); }
  a { color: var(--accent-teal); }
  hr { border: 0; border-top: 1px solid var(--border-subtle); margin: 1.65rem 0; }
  blockquote {
    margin: 1rem 0 1.25rem;
    padding: 0.9rem 1.15rem;
    background: var(--bg-warm-tint);
    border-left: 4px solid var(--accent-teal);
    border-radius: 0 10px 10px 0;
  }
  blockquote p:last-child { margin-bottom: 0; }
  code {
    background: var(--bg-warm-tint);
    color: var(--ink-primary);
    padding: 0.1rem 0.35rem;
    border-radius: 5px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.9em;
  }
  pre {
    background: var(--bg-warm-tint);
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 0.9rem 1rem;
    overflow-x: auto;
  }
  pre code { background: transparent; padding: 0; }
  .table-wrap { overflow-x: auto; margin: 1rem 0 1.35rem; }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.93rem;
  }
  th, td {
    text-align: left;
    vertical-align: top;
    padding: 0.65rem 0.75rem;
    border: 1px solid var(--border-subtle);
  }
  th {
    background: var(--bg-sage-tint);
    color: var(--accent-teal);
    font-weight: 700;
  }
  tr:nth-child(even) td { background: #fdfbf8; }
  ul, ol { margin: 0.4rem 0 1rem; padding-left: 1.4rem; color: var(--ink-secondary); }
  li { margin-bottom: 0.4rem; }
  ul.checklist { list-style: none; padding-left: 0.15rem; }
  li.check-item label { display: flex; align-items: flex-start; gap: 0.55rem; cursor: pointer; }
  li.check-item input[type="checkbox"] { margin-top: 0.32rem; width: 1rem; height: 1rem; accent-color: var(--accent-teal); flex-shrink: 0; }
  .card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 0.9rem; margin: 1.25rem 0; }
  .card {
    display: block;
    text-decoration: none;
    background: var(--bg-canvas);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    padding: 1rem 1.1rem;
    color: var(--ink-primary);
  }
  .card:hover { border-color: var(--accent-teal); background: var(--bg-sage-tint); }
  .card-title { font-weight: 700; color: var(--accent-teal); margin-bottom: 0.3rem; font-size: 0.98rem; }
  .card-meta { font-size: 0.84rem; color: var(--ink-muted); }
  @media (max-width: 640px) {
    body { padding: 0.75rem; }
    .page { padding: 1.25rem; border-radius: 12px; }
  }
  @media print {
    body { background: #ffffff; padding: 0; font-size: 11pt; }
    .page { max-width: none; border: 0; border-radius: 0; padding: 0; box-shadow: none; }
    .toolbar { display: none; }
    h2, h3 { break-after: avoid; }
    tr, blockquote { break-inside: avoid; }
    a { color: #000000; text-decoration: none; }
  }
`;

function wrapPrintableHtml(title, bodyHtml, slug) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} | Getting Started with AI at Work</title>
  <style>${SHARED_CSS}</style>
</head>
<body>
  <article class="page">
    <div class="toolbar">
      <span>Getting Started with AI at Work · Printable Template</span>
      <div class="toolbar-actions">
        <a class="btn" href="../README-START-HERE.html">All Templates</a>
        <a class="btn" href="../markdown-source/${escapeHtml(slug)}.md">Markdown Source</a>
        <button class="btn btn-primary" type="button" onclick="window.print()">Print / Save as PDF</button>
      </div>
    </div>
    ${bodyHtml}
  </article>
</body>
</html>
`;
}

function buildBundleIndexHtml(templates, spanishHandouts = []) {
  const cohortSlugs = new Set([
    "cohort-in-a-box-30-day",
    "manager-4-week-micro-habits",
    "team-confidence-pulse",
  ]);
  const cohortItems = templates.filter((t) => cohortSlugs.has(t.slug));
  const leaderItems = templates.filter((t) => !cohortSlugs.has(t.slug));

  const renderCards = (list) =>
    `<div class="card-grid">${list
      .map(
        (t) =>
          `<a class="card" href="printable-html/${escapeHtml(t.slug)}.html">
            <div class="card-title">${escapeHtml(t.title)}</div>
            <div class="card-meta">Open printable page &rarr; (${escapeHtml(t.slug)}.html)</div>
          </a>`
      )
      .join("\n")}</div>`;

  const spanishSection =
    spanishHandouts.length > 0
      ? `
    <h2>3. Espa&ntilde;ol &middot; Gu&iacute;as Esenciales para el Equipo (${spanishHandouts.length} Folletos)</h2>
    <div class="card-grid">${spanishHandouts
      .map(
        (item) =>
          `<a class="card" href="espanol/${escapeHtml(item.slug)}.html">
            <div class="card-title">${escapeHtml(item.title)}</div>
            <div class="card-meta">Abrir versi&oacute;n imprimible &rarr; (espanol/${escapeHtml(item.slug)}.html &middot; fuente .md incluida)</div>
          </a>`
      )
      .join("\n")}</div>`
      : "";

  const body = `
    <h1>Leader &amp; Cohort Templates Bundle</h1>
    <blockquote>
      <p><strong>Start here:</strong> Double-click any card below to open a clean, printable template right in your web browser. Use <strong>Print / Save as PDF</strong> or copy and paste directly into Word, Google Docs, SharePoint, or email. Plain Markdown source files are also included in <code>markdown-source/</code> and Spanish handouts in <code>espanol/</code>.</p>
    </blockquote>

    <h2>1. 30-Day Team Rollout &amp; Measurement Kit</h2>
    ${renderCards(cohortItems)}
    <div class="card-grid">
      <a class="card" href="pilot-value-tracker.csv">
        <div class="card-title">Pilot Value Tracker Spreadsheet (CSV)</div>
        <div class="card-meta">Opens in Excel or Google Sheets (pilot-value-tracker.csv). Separates Reclaimed Capacity from Cash Spend Avoided.</div>
      </a>
    </div>

    <h2>2. Lead &amp; Govern Templates (10 Core Worksheets)</h2>
    ${renderCards(leaderItems)}
    ${spanishSection}

    <hr />
    <p><strong>Reminder:</strong> These starter templates are educational tools, not legal, HR, or IT security advice. Confirm approved tools, data rules, and procurement steps with your internal IT Business Relationship Manager (BRM), HR, and Legal partners before publishing.</p>
  `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Leader &amp; Cohort Templates Bundle | Getting Started with AI at Work</title>
  <style>${SHARED_CSS}</style>
</head>
<body>
  <article class="page">
    <div class="toolbar">
      <span>Getting Started with AI at Work · Offline Template Pack (${templates.length} Templates + ${spanishHandouts.length} Spanish Handouts + 1 CSV Tracker)</span>
      <div class="toolbar-actions">
        <button class="btn btn-primary" type="button" onclick="window.print()">Print Index</button>
      </div>
    </div>
    ${body}
  </article>
</body>
</html>
`;
}

function main() {
  // 1. Build deterministic SCORM 1.2 launcher wrapper ZIP
  const scormFiles = ["imsmanifest.xml", "index.html", "README.md"];
  const scormEntries = scormFiles.map((fileName) => {
    const filePath = path.join(scormDir, fileName);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing SCORM launch kit file: ${filePath}`);
    }
    return { name: fileName, data: fs.readFileSync(filePath) };
  });
  const scormZipPath = path.join(scormDir, "scorm-launch-wrapper.zip");
  const scormZipBuf = buildDeterministicZip(scormEntries);
  fs.writeFileSync(scormZipPath, scormZipBuf);

  // 2. Build deterministic Leader & Cohort Templates Bundle ZIP
  const mdFiles = fs
    .readdirSync(templatesDir)
    .filter((f) => f.endsWith(".md"))
    .sort();

  if (mdFiles.length < 13) {
    throw new Error(`Expected at least 13 .md templates in public/templates/, found ${mdFiles.length}`);
  }

  const csvPath = path.join(templatesDir, "pilot-value-tracker.csv");
  if (!fs.existsSync(csvPath)) {
    throw new Error(`Missing required CSV tracker: ${csvPath}`);
  }

  const bundleEntries = [];
  const templateMeta = [];

  for (const fileName of mdFiles) {
    const slug = fileName.replace(/\.md$/, "");
    const mdRaw = fs.readFileSync(path.join(templatesDir, fileName), "utf8");
    const titleMatch = mdRaw.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].trim() : slug;

    templateMeta.push({ slug, title });

    const bodyHtml = markdownToHtml(mdRaw);
    const printableHtml = wrapPrintableHtml(title, bodyHtml, slug);

    bundleEntries.push({
      name: `markdown-source/${fileName}`,
      data: Buffer.from(mdRaw, "utf8"),
    });
    bundleEntries.push({
      name: `printable-html/${slug}.html`,
      data: Buffer.from(printableHtml, "utf8"),
    });
  }

  // Package Spanish handouts from public/templates/es/ (*.md and *.html) under espanol/
  const spanishDir = path.join(templatesDir, "es");
  const spanishHandouts = [];
  let spanishFileCount = 0;

  if (fs.existsSync(spanishDir)) {
    const esFiles = fs
      .readdirSync(spanishDir)
      .filter((f) => f.endsWith(".md") || f.endsWith(".html"))
      .sort();

    for (const esFile of esFiles) {
      const fullPath = path.join(spanishDir, esFile);
      bundleEntries.push({
        name: `espanol/${esFile}`,
        data: fs.readFileSync(fullPath),
      });
      spanishFileCount++;
    }

    const esMdFiles = esFiles.filter((f) => f.endsWith(".md"));
    for (const esMd of esMdFiles) {
      const slug = esMd.replace(/\.md$/, "");
      if (!esFiles.includes(`${slug}.html`)) continue;
      const mdRaw = fs.readFileSync(path.join(spanishDir, esMd), "utf8");
      const titleMatch = mdRaw.match(/^#\s+(.+)$/m);
      const title = titleMatch ? titleMatch[1].trim() : slug;
      spanishHandouts.push({ slug, title });
    }
  }

  bundleEntries.push({
    name: "pilot-value-tracker.csv",
    data: fs.readFileSync(csvPath),
  });
  bundleEntries.push({
    name: "README-START-HERE.html",
    data: Buffer.from(
      buildBundleIndexHtml(templateMeta, spanishHandouts),
      "utf8"
    ),
  });

  const bundleZipPath = path.join(templatesDir, "leader-templates-bundle.zip");
  const bundleZipBuf = buildDeterministicZip(bundleEntries);
  fs.writeFileSync(bundleZipPath, bundleZipBuf);

  console.log(
    `Built deterministic bundles:\n` +
      ` - ${path.relative(root, scormZipPath)} (${scormEntries.length} files, ${scormZipBuf.length} bytes)\n` +
      ` - ${path.relative(root, bundleZipPath)} (${bundleEntries.length} files: ${mdFiles.length} .md + ${mdFiles.length} .html + ${spanishFileCount} espanol/ + CSV + index, ${bundleZipBuf.length} bytes)`
  );
}

main();
