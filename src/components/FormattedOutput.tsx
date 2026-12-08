import React from 'react';

interface FormattedOutputProps {
  text: string;
  className?: string;
}

/**
 * Find the matching closing delimiter (`**` or `__`), skipping inline code spans
 * and nested single-* italic spans so `**bold (*italic*)**` and `**3-5 *scene***` parse cleanly.
 */
function findClosingDoubleMarker(line: string, startAfterOpen: number, marker: '**' | '__'): number {
  let inSingleStar = false;
  let j = startAfterOpen;

  while (j < line.length) {
    if (line[j] === '`') {
      const codeEnd = line.indexOf('`', j + 1);
      if (codeEnd !== -1) {
        j = codeEnd + 1;
        continue;
      }
    }

    if (line.startsWith(marker, j)) {
      if (marker === '**' && inSingleStar && line[j + 2] === '*') {
        return j + 1;
      }
      return j;
    }

    if (marker === '**' && line[j] === '*') {
      if (!inSingleStar && j + 1 < line.length && !/\s/.test(line[j + 1])) {
        inSingleStar = true;
      } else if (inSingleStar && j > startAfterOpen && !/\s/.test(line[j - 1])) {
        inSingleStar = false;
      }
    }

    j++;
  }

  return -1;
}

/**
 * Parse inline markdown tokens (**bold**, __bold__, *italic*, `code`),
 * supporting nested formatting without leaving raw asterisk markers visible.
 */
function renderInlineTokens(line: string, keyPrefix = 't'): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let plainStart = 0;
  let i = 0;
  let key = 0;

  const flushPlain = (end: number) => {
    if (end > plainStart) {
      nodes.push(line.slice(plainStart, end));
    }
  };

  while (i < line.length) {
    if (line[i] === '`') {
      const codeEnd = line.indexOf('`', i + 1);
      if (codeEnd !== -1 && codeEnd > i + 1) {
        flushPlain(i);
        nodes.push(
          <code
            key={`${keyPrefix}-${key++}`}
            className="px-1.5 py-0.5 rounded-md bg-[#F1F5F9] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#A94F00] dark:text-[#FFC15C] font-mono text-[0.86em] font-medium"
          >
            {line.slice(i + 1, codeEnd)}
          </code>
        );
        i = codeEnd + 1;
        plainStart = i;
        continue;
      }
    }

    if (line.startsWith('**', i) || line.startsWith('__', i)) {
      const marker = line.slice(i, i + 2) as '**' | '__';
      const closeIdx = findClosingDoubleMarker(line, i + 2, marker);
      if (closeIdx > i + 2) {
        flushPlain(i);
        const inner = line.slice(i + 2, closeIdx);
        const childKey = `${keyPrefix}-${key++}`;
        nodes.push(
          <strong key={childKey} className="font-semibold text-[#17212F] dark:text-[#F8FAFC]">
            {renderInlineTokens(inner, childKey)}
          </strong>
        );
        i = closeIdx + 2;
        plainStart = i;
        continue;
      }
    }

    if (line[i] === '*' && line[i + 1] !== '*' && i + 1 < line.length && !/\s/.test(line[i + 1])) {
      let j = i + 1;
      let closeIdx = -1;
      while (j < line.length) {
        if (line[j] === '`') {
          const codeEnd = line.indexOf('`', j + 1);
          if (codeEnd !== -1) {
            j = codeEnd + 1;
            continue;
          }
        }
        if (line[j] === '*' && line[j + 1] !== '*' && !/\s/.test(line[j - 1])) {
          closeIdx = j;
          break;
        }
        if (line.startsWith('**', j)) {
          j += 2;
          continue;
        }
        j++;
      }

      if (closeIdx > i + 1) {
        flushPlain(i);
        const inner = line.slice(i + 1, closeIdx);
        const childKey = `${keyPrefix}-${key++}`;
        nodes.push(
          <em key={childKey} className="italic">
            {renderInlineTokens(inner, childKey)}
          </em>
        );
        i = closeIdx + 1;
        plainStart = i;
        continue;
      }
    }

    i++;
  }

  flushPlain(line.length);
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
          className="my-2.5 pl-4 pr-3.5 py-2.5 border-l-3 border-[#FFB034] italic text-[#17212F] dark:text-[#F1F5F9] bg-amber-50/50 dark:bg-amber-950/20 rounded-r-xl"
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
        <div
          key={`hd-${i}`}
          className="font-sans font-bold tracking-tight text-[1.06em] text-[#17212F] dark:text-white pt-2.5 pb-1 flex items-center gap-2 border-b border-[#D7DEE7]/60 dark:border-[#344154]/60"
        >
          <span className="w-1 h-4 rounded-full bg-[#FFB034] shrink-0" aria-hidden="true" />
          <span>{renderInlineTokens(headingMatch[2])}</span>
        </div>
      );
      i++;
      continue;
    }

    const bulletMatch = trimmed.match(/^(?:[-*•])\s+(.+)$/);
    if (bulletMatch) {
      blocks.push(
        <div key={`bl-${i}`} className="flex items-start gap-2.5 pl-1">
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#A94F00] dark:bg-[#FFC15C] shrink-0 mt-[0.6em]"
            aria-hidden="true"
          />
          <span className="min-w-0 flex-1 leading-[1.7]">{renderInlineTokens(bulletMatch[1])}</span>
        </div>
      );
      i++;
      continue;
    }

    const orderedMatch = trimmed.match(/^(\d+\.)\s+(.+)$/);
    if (orderedMatch) {
      blocks.push(
        <div key={`ol-${i}`} className="flex items-start gap-2.5 pl-0.5">
          <span className="shrink-0 min-w-[1.5rem] h-5 px-1 rounded bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-center font-mono text-[11px] font-bold text-[#A94F00] dark:text-[#FFC15C] flex items-center justify-center mt-1 tabular-nums">
            {orderedMatch[1].replace('.', '')}
          </span>
          <span className="min-w-0 flex-1 leading-[1.7]">{renderInlineTokens(orderedMatch[2])}</span>
        </div>
      );
      i++;
      continue;
    }

    blocks.push(
      <div key={`ln-${i}`} className="leading-[1.7]">
        {renderInlineTokens(rawLine)}
      </div>
    );
    i++;
  }

  return <div className={`font-reading space-y-2 break-words ${className}`}>{blocks}</div>;
};
