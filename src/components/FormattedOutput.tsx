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

  return (
    <div className={`space-y-1 break-words ${className}`}>
      {lines.map((rawLine, idx) => {
        const trimmed = rawLine.trim();

        if (!trimmed) {
          return <div key={idx} className="h-1.5" />;
        }

        const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
        if (headingMatch) {
          return (
            <div key={idx} className="font-bold text-[1.05em] pt-1">
              {renderInlineTokens(headingMatch[2])}
            </div>
          );
        }

        const bulletMatch = trimmed.match(/^(?:[-*•])\s+(.+)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="shrink-0 opacity-80">•</span>
              <span className="min-w-0 flex-1">{renderInlineTokens(bulletMatch[1])}</span>
            </div>
          );
        }

        return (
          <div key={idx} className="leading-relaxed">
            {renderInlineTokens(rawLine)}
          </div>
        );
      })}
    </div>
  );
};
