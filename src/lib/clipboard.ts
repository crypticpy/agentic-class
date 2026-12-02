/** Copies text, falling back to a hidden textarea where the Clipboard API is blocked. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInlineMarkdown(text: string): string {
  const codeSpans: string[] = [];
  const withCodePlaceholders = text.replace(/`([^`]+)`/g, (_match, code: string) => {
    const idx = codeSpans.length;
    codeSpans.push(
      `<code style="font-family: Consolas, 'Courier New', monospace; background-color: #f3f1eb; padding: 1px 4px; border-radius: 3px; font-size: 92%;">${escapeHtml(code)}</code>`
    );
    return `\u0000CODE${idx}\u0000`;
  });

  let html = escapeHtml(withCodePlaceholders);
  // Restore intentional inline line breaks used inside Markdown tables
  html = html.replace(/&lt;br\s*\/?&gt;/gi, "<br />");
  // Markdown links with safe protocols
  html = html.replace(
    /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g,
    '<a href="$2" style="color: #1d6f6a; text-decoration: underline;">$1</a>'
  );
  // Bold (**text**) then italic (*text*)
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");

  return html.replace(/\u0000CODE(\d+)\u0000/g, (_match, idx: string) => {
    return codeSpans[Number(idx)] ?? "";
  });
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function parseTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

function formatListItem(rawText: string): string {
  if (/^\[ \]\s+/.test(rawText)) {
    return `&#9744; ${formatInlineMarkdown(rawText.replace(/^\[ \]\s+/, ""))}`;
  }
  if (/^\[[xX]\]\s+/.test(rawText)) {
    return `&#9745; ${formatInlineMarkdown(rawText.replace(/^\[[xX]\]\s+/, ""))}`;
  }
  return formatInlineMarkdown(rawText);
}

function isBlockStarter(lines: string[], index: number): boolean {
  const line = lines[index];
  if (!line || !line.trim()) return true;
  if (/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line)) return true;
  if (/^#{1,4}\s+/.test(line)) return true;
  if (/^\s*>\s?/.test(line)) return true;
  if (/^\s*[-*]\s+/.test(line)) return true;
  if (/^\s*\d+\.\s+/.test(line)) return true;
  if (
    line.includes("|") &&
    index + 1 < lines.length &&
    isTableSeparator(lines[index + 1])
  ) {
    return true;
  }
  return false;
}

function markdownToDocsHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const blocks: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line)) {
      blocks.push(
        '<hr style="border: 0; border-top: 1px solid #d7d2c8; margin: 14px 0;" />'
      );
      i += 1;
      continue;
    }

    // Headings (# .. ####)
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = formatInlineMarkdown(headingMatch[2].trim());
      const styles: Record<number, string> = {
        1: "font-size: 18pt; font-weight: 700; color: #1f2421; margin: 0 0 10px 0; line-height: 1.25;",
        2: "font-size: 13.5pt; font-weight: 700; color: #1f2421; margin: 16px 0 8px 0; line-height: 1.3;",
        3: "font-size: 11.5pt; font-weight: 700; color: #1f2421; margin: 12px 0 6px 0; line-height: 1.35;",
        4: "font-size: 11pt; font-weight: 700; color: #1f2421; margin: 10px 0 4px 0; line-height: 1.35;",
      };
      blocks.push(`<h${level} style="${styles[level]}">${content}</h${level}>`);
      i += 1;
      continue;
    }

    // Pipe table
    if (
      line.includes("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = parseTableRow(line);
      i += 2;
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        bodyRows.push(parseTableRow(lines[i]));
        i += 1;
      }

      const theadCells = headers
        .map(
          (cell) =>
            `<th style="border: 1px solid #c9c3b8; background-color: #f3f1eb; padding: 7px 10px; text-align: left; font-weight: 700; color: #1f2421;">${formatInlineMarkdown(cell)}</th>`
        )
        .join("");

      const tbodyRows = bodyRows
        .map((row) => {
          const cells = headers
            .map((_, colIdx) => {
              const cellText = row[colIdx] ?? "";
              return `<td style="border: 1px solid #c9c3b8; padding: 7px 10px; text-align: left; vertical-align: top; color: #1f2421;">${formatInlineMarkdown(cellText)}</td>`;
            })
            .join("");
          return `<tr>${cells}</tr>`;
        })
        .join("");

      blocks.push(
        `<table style="border-collapse: collapse; width: 100%; margin: 10px 0 14px 0; font-size: 10.5pt; color: #1f2421;"><thead><tr>${theadCells}</tr></thead><tbody>${tbodyRows}</tbody></table>`
      );
      continue;
    }

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      const quoteParagraphs = quoteLines
        .join("\n")
        .split(/\n\s*\n/)
        .map((para) => para.trim())
        .filter(Boolean)
        .map(
          (para) =>
            `<p style="margin: 4px 0; line-height: 1.5;">${formatInlineMarkdown(para.replace(/\n/g, " "))}</p>`
        )
        .join("");
      blocks.push(
        `<blockquote style="margin: 10px 0 14px 0; padding: 8px 12px; border-left: 3px solid #2b7a78; background-color: #f7f5f0; color: #1f2421;">${quoteParagraphs}</blockquote>`
      );
      continue;
    }

    // Bullet list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const text = lines[i].replace(/^\s*[-*]\s+/, "");
        items.push(
          `<li style="margin: 4px 0; line-height: 1.5;">${formatListItem(text)}</li>`
        );
        i += 1;
      }
      blocks.push(
        `<ul style="margin: 8px 0 12px 20px; padding: 0;">${items.join("")}</ul>`
      );
      continue;
    }

    // Numbered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const text = lines[i].replace(/^\s*\d+\.\s+/, "");
        items.push(
          `<li style="margin: 4px 0; line-height: 1.5;">${formatListItem(text)}</li>`
        );
        i += 1;
      }
      blocks.push(
        `<ol style="margin: 8px 0 12px 20px; padding: 0;">${items.join("")}</ol>`
      );
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (i < lines.length && !isBlockStarter(lines, i)) {
      paraLines.push(lines[i]);
      i += 1;
    }
    const paraHtml = paraLines
      .map((pl, idx) => {
        const formatted = formatInlineMarkdown(pl.trim());
        const hardBreak = / {2,}$/.test(pl) && idx < paraLines.length - 1;
        return hardBreak ? `${formatted}<br />` : formatted;
      })
      .join(" ")
      .replace(/<br \/> /g, "<br />");
    blocks.push(`<p style="margin: 8px 0; line-height: 1.5;">${paraHtml}</p>`);
  }

  return `<div style="font-family: Arial, sans-serif; font-size: 11pt; color: #1f2421; line-height: 1.5;">${blocks.join("")}</div>`;
}

/**
 * Copies Markdown as clean semantic HTML plus plain text so managers can paste
 * formatted headings, lists, and tables directly into Microsoft Word or Google Docs.
 */
export async function copyMarkdownForDocs(markdown: string): Promise<boolean> {
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.write === "function" &&
    typeof ClipboardItem !== "undefined"
  ) {
    try {
      const html = markdownToDocsHtml(markdown);
      const item = new ClipboardItem({
        "text/html": new Blob([html], { type: "text/html" }),
        "text/plain": new Blob([markdown], { type: "text/plain" }),
      });
      await navigator.clipboard.write([item]);
      return true;
    } catch {
      return copyText(markdown);
    }
  }
  return copyText(markdown);
}
