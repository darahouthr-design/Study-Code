import React from 'react';

interface RichLessonContentProps {
  content: string;
  compact?: boolean;
}

type Segment =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; lines: string[] }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

function isTableDivider(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|')) return false;
  const cells = trimmed
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
  return cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell));
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function parseSegments(content: string): Segment[] {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const segments: Segment[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Subheadings (### or ####)
    const headingMatch = /^(#{2,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      segments.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i += 1;
      continue;
    }

    // Markdown table
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      isTableDivider(lines[i + 1])
    ) {
      const headers = splitTableRow(trimmed);
      i += 2; // Skip header + divider
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|')) {
        const rowCells = splitTableRow(lines[i]);
        if (rowCells.some((c) => c.length > 0)) {
          rows.push(rowCells);
        }
        i += 1;
      }
      segments.push({ type: 'table', headers, rows });
      continue;
    }

    // Unordered list (- item or * item)
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      segments.push({ type: 'ul', items });
      continue;
    }

    // Ordered list (1. item or ១. item)
    if (/^(?:\d+|[០-៩]+)[.)]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^(?:\d+|[០-៩]+)[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^(?:\d+|[០-៩]+)[.)]\s+/, ''));
        i += 1;
      }
      segments.push({ type: 'ol', items });
      continue;
    }

    // Paragraph block until blank line or structural marker
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur) break;
      if (/^(#{2,4})\s+/.test(cur)) break;
      if (/^[-*]\s+/.test(cur)) break;
      if (/^(?:\d+|[០-៩]+)[.)]\s+/.test(cur)) break;
      if (cur.includes('|') && i + 1 < lines.length && isTableDivider(lines[i + 1])) break;
      paraLines.push(lines[i]);
      i += 1;
    }
    if (paraLines.length > 0) {
      segments.push({ type: 'paragraph', lines: paraLines });
    }
  }

  return segments;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Split safely on `inline code` and **bold** spans without raw HTML injection
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-700/80 font-mono text-[0.85em] text-blue-700 dark:text-sky-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-[#F0F6FC]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export function RichLessonContent({ content, compact = false }: RichLessonContentProps) {
  const segments = parseSegments(content);
  const textSize = compact ? 'text-xs leading-relaxed' : 'text-sm leading-relaxed';

  return (
    <div className="space-y-3">
      {segments.map((seg, idx) => {
        if (seg.type === 'heading') {
          return (
            <h4
              key={idx}
              className={`${
                seg.level <= 3 ? 'text-sm sm:text-[15px]' : 'text-xs sm:text-sm'
              } font-semibold text-slate-900 dark:text-[#F0F6FC] pt-1`}
            >
              {renderInlineFormatting(seg.text)}
            </h4>
          );
        }

        if (seg.type === 'ul') {
          return (
            <ul
              key={idx}
              className={`list-disc pl-5 space-y-1.5 ${textSize} text-slate-700 dark:text-slate-300`}
            >
              {seg.items.map((item, li) => (
                <li key={li}>{renderInlineFormatting(item)}</li>
              ))}
            </ul>
          );
        }

        if (seg.type === 'ol') {
          return (
            <ol
              key={idx}
              className={`list-decimal pl-5 space-y-1.5 ${textSize} text-slate-700 dark:text-slate-300`}
            >
              {seg.items.map((item, li) => (
                <li key={li}>{renderInlineFormatting(item)}</li>
              ))}
            </ol>
          );
        }

        if (seg.type === 'table') {
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D1117]/60"
            >
              <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                <thead>
                  <tr className="bg-slate-100/90 dark:bg-[#1C2128] border-b border-slate-200 dark:border-slate-800">
                    {seg.headers.map((header, hi) => (
                      <th
                        key={hi}
                        className="px-3.5 py-2.5 font-semibold text-slate-800 dark:text-[#F0F6FC] whitespace-nowrap"
                      >
                        {renderInlineFormatting(header)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
                  {seg.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className="hover:bg-slate-100/60 dark:hover:bg-[#1C2128]/60 transition-colors"
                    >
                      {seg.headers.map((_, ci) => (
                        <td
                          key={ci}
                          className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300 align-top"
                        >
                          {renderInlineFormatting(row[ci] ?? '')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return (
          <p
            key={idx}
            className={`${textSize} text-slate-700 dark:text-slate-300 whitespace-pre-line`}
          >
            {seg.lines.map((line, li) => (
              <React.Fragment key={li}>
                {li > 0 && '\n'}
                {renderInlineFormatting(line)}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
