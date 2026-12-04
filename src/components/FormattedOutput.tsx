import React from 'react';

interface FormattedOutputProps {
  text: string;
  className?: string;
}

/**
 * Parse inline markdown tokens (**bold**, __bold__, *italic*, `code`)
 * into clean React nodes without leaving raw asterisk markers visible.
 */
function renderInlineTokens(line: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*\n]+?\*\*|__[^_\n]+?__|`[^`\n]+?`|\*(?!\s)[^*\n]+?(?<!\s)\*)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (
      (token.startsWith('**') && token.endsWith('**')) ||
      (token.startsWith('__') && token.endsWith('__'))
    ) {
      nodes.push(
        <strong key={key++} className="font-bold">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key++}
          className="px-1 py-0.5 rounded bg-black/15 dark:bg-white/10 font-mono text-[0.92em]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes;
}

/**
 * Renders AI simulator output with clean formatting (bold, italic, inline code,
 * headings, and bullet lists) so raw Markdown symbols like ** are never exposed.
 */
export const FormattedOutput: React.FC<FormattedOutputProps> = ({ text, className = '' }) => {
  if (!text) return null;

  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      blocks.push(<div key={`sp-${i}`} className="h-1.5" />);
      i++;
      continue;
    }

    // Markdown table block (header | row, separator | --- |, data rows)
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|\s*[:\-]+\s*(\|\s*[:\-]+\s*)+\|?$/.test(lines[i + 1].trim())
    ) {
      const parseCells = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseCells(trimmed);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseCells(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-2 overflow-x-auto rounded-xl border border-[#D7DEE7] dark:border-[#344154]"
        >
          <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
            <thead className="bg-[#F8FAFC] dark:bg-[#222D3D] text-[#17212F] dark:text-white">
              <tr>
                {headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-3 py-2.5 font-bold border-b border-[#D7DEE7] dark:border-[#344154]"
                  >
                    {renderInlineTokens(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D7DEE7] dark:divide-[#344154] bg-white dark:bg-[#1A2230]">
              {rows.map((r, rIdx) => (
                <tr key={rIdx}>
                  {headers.map((_, cIdx) => (
                    <td key={cIdx} className="px-3 py-2.5 align-top leading-relaxed">
                      {renderInlineTokens(r[cIdx] ?? '')}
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

    if (trimmed.startsWith('> ')) {
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-2 pl-3.5 py-1 border-l-2 border-[#A94F00] dark:border-[#FFC15C] italic text-[#17212F] dark:text-[#F1F5F9] bg-[#F8FAFC] dark:bg-[#222D3D]/60 rounded-r-lg pr-3"
        >
          {renderInlineTokens(trimmed.slice(2))}
        </blockquote>
      );
      i++;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      blocks.push(
        <div key={`hd-${i}`} className="font-bold text-[1.05em] text-[#17212F] dark:text-white pt-1.5">
          {renderInlineTokens(headingMatch[2])}
        </div>
      );
      i++;
      continue;
    }

    const bulletMatch = trimmed.match(/^(?:[-*•])\s+(.+)$/);
    if (bulletMatch) {
      blocks.push(
        <div key={`bl-${i}`} className="flex items-start gap-2 pl-1">
          <span className="shrink-0 opacity-80">•</span>
          <span className="min-w-0 flex-1 leading-relaxed">{renderInlineTokens(bulletMatch[1])}</span>
        </div>
      );
      i++;
      continue;
    }

    const orderedMatch = trimmed.match(/^(\d+\.)\s+(.+)$/);
    if (orderedMatch) {
      blocks.push(
        <div key={`ol-${i}`} className="flex items-start gap-2 pl-1">
          <span className="shrink-0 font-mono text-[0.9em] font-bold text-[#A94F00] dark:text-[#FFC15C]">
            {orderedMatch[1]}
          </span>
          <span className="min-w-0 flex-1 leading-relaxed">{renderInlineTokens(orderedMatch[2])}</span>
        </div>
      );
      i++;
      continue;
    }

    blocks.push(
      <div key={`ln-${i}`} className="leading-relaxed">
        {renderInlineTokens(rawLine)}
      </div>
    );
    i++;
  }

  return <div className={`space-y-1.5 break-words ${className}`}>{blocks}</div>;
};
