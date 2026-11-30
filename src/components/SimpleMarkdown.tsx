import type { ReactNode } from "react";

/** Turns **bold** and `code` into elements; everything else stays plain text. */
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-[var(--ink-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={index} className="font-mono text-[0.92em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());
}

/**
 * A small, safe Markdown view for worked examples: headings, lists, tables,
 * quotes, code blocks, bold and inline code. No raw HTML is ever rendered.
 */
export function SimpleMarkdown({ markdown }: { markdown: string }) {
  const lines = markdown.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    const key = blocks.length;

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre
          key={key}
          className="overflow-x-auto rounded-lg bg-[var(--bg-warm-tint)]/70 p-3 font-mono text-xs leading-relaxed text-[var(--ink-primary)] whitespace-pre-wrap"
        >
          {code.join("\n")}
        </pre>
      );
      continue;
    }

    if (trimmed.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = splitRow(lines[i]);
        const isDivider = cells.every((cell) => /^:?-{2,}:?$/.test(cell));
        if (!isDivider) rows.push(cells);
        i += 1;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={key} className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-strong)]">
                {head.map((cell, c) => (
                  <th
                    key={c}
                    className="px-2 py-1.5 font-semibold text-[var(--ink-primary)]"
                  >
                    {renderInline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r} className="border-b border-[var(--border-subtle)] align-top">
                  {row.map((cell, c) => (
                    <td key={c} className="px-2 py-1.5 text-[var(--ink-secondary)]">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    i += 1;

    if (/^-{3,}$/.test(trimmed)) {
      blocks.push(<hr key={key} className="border-[var(--border-subtle)]" />);
    } else if (trimmed.startsWith("# ")) {
      blocks.push(
        <p key={key} className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
          {renderInline(trimmed.slice(2))}
        </p>
      );
    } else if (/^#{2,6}\s/.test(trimmed)) {
      blocks.push(
        <p
          key={key}
          className="pt-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]"
        >
          {renderInline(trimmed.replace(/^#{2,6}\s+/, ""))}
        </p>
      );
    } else if (/^[-*]\s+\[[ xX]\]\s/.test(trimmed)) {
      const done = /^[-*]\s+\[[xX]\]/.test(trimmed);
      blocks.push(
        <p key={key} className="flex gap-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          <span aria-hidden="true">{done ? "☑" : "☐"}</span>
          <span>{renderInline(trimmed.replace(/^[-*]\s+\[[ xX]\]\s+/, ""))}</span>
        </p>
      );
    } else if (/^[-*]\s/.test(trimmed)) {
      const indent = line.length - line.trimStart().length;
      blocks.push(
        <p
          key={key}
          className="flex gap-2 text-sm leading-relaxed text-[var(--ink-secondary)]"
          style={indent >= 2 ? { paddingLeft: "1rem" } : undefined}
        >
          <span aria-hidden="true">•</span>
          <span>{renderInline(trimmed.replace(/^[-*]\s+/, ""))}</span>
        </p>
      );
    } else if (/^\d+[.)]\s/.test(trimmed)) {
      const number = trimmed.match(/^\d+/)?.[0];
      blocks.push(
        <p key={key} className="flex gap-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          <span className="font-semibold text-[var(--ink-primary)]">{number}.</span>
          <span>{renderInline(trimmed.replace(/^\d+[.)]\s+/, ""))}</span>
        </p>
      );
    } else if (trimmed.startsWith(">")) {
      blocks.push(
        <p
          key={key}
          className="border-l-2 border-[var(--border-strong)] pl-3 text-sm italic leading-relaxed text-[var(--ink-secondary)]"
        >
          {renderInline(trimmed.replace(/^>\s?/, ""))}
        </p>
      );
    } else {
      blocks.push(
        <p key={key} className="text-sm leading-relaxed text-[var(--ink-secondary)]">
          {renderInline(trimmed)}
        </p>
      );
    }
  }

  return <div className="space-y-1.5">{blocks}</div>;
}
