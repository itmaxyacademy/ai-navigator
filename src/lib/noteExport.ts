import { UserLearningNote } from '../types';

const ALLOWED_ALIGN = new Set(['left', 'center', 'right', 'justify']);

/**
 * Strip unsafe tags and attributes from editor HTML while preserving formatting.
 */
export function sanitizeNoteHtml(rawHtml: string): string {
  if (!rawHtml || typeof DOMParser === 'undefined') return '';
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  doc.body.querySelectorAll('script, style, iframe, object, embed, link, meta').forEach((el) => el.remove());
  doc.body.querySelectorAll('*').forEach((node) => {
    const el = node as HTMLElement;
    const align = el.style?.textAlign?.toLowerCase();
    Array.from(el.attributes).forEach((attr) => el.removeAttribute(attr.name));
    if (align && ALLOWED_ALIGN.has(align)) {
      el.style.textAlign = align;
    }
  });
  return doc.body.innerHTML;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeSafeFilename(title: string): string {
  const base = (title || 'Catatan_Belajar')
    .trim()
    .replace(/[^a-zA-Z0-9\s-_]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 60);
  return base || 'Catatan_Belajar';
}

function formatNoteDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function triggerDownload(content: BlobPart, mimeType: string, filename: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Extract word count, character count, and short preview text from note HTML.
 */
export function getNotePlainStats(html: string): { words: number; chars: number; preview: string } {
  if (!html || typeof DOMParser === 'undefined') {
    return { words: 0, chars: 0, preview: '' };
  }
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const raw = (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
  const words = raw ? raw.split(' ').filter(Boolean).length : 0;
  return {
    words,
    chars: raw.length,
    preview: raw.slice(0, 90),
  };
}

/**
 * Convert sanitized note HTML into clean Markdown.
 */
export function htmlToMarkdown(html: string): string {
  if (!html || typeof DOMParser === 'undefined') return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');

  const walk = (node: Node, listCtx?: { ordered: boolean; index: number }): string => {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent || '').replace(/\u00a0/g, ' ');
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';

    const el = node as HTMLElement;
    const tag = el.tagName.toUpperCase();
    const inner = () => Array.from(el.childNodes).map((c) => walk(c, listCtx)).join('');

    switch (tag) {
      case 'BR':
        return '\n';
      case 'HR':
        return '\n---\n\n';
      case 'H1':
        return `\n# ${inner().trim()}\n\n`;
      case 'H2':
        return `\n## ${inner().trim()}\n\n`;
      case 'H3':
        return `\n### ${inner().trim()}\n\n`;
      case 'STRONG':
      case 'B': {
        const txt = inner().trim();
        return txt ? `**${txt}**` : '';
      }
      case 'EM':
      case 'I': {
        const txt = inner().trim();
        return txt ? `*${txt}*` : '';
      }
      case 'U': {
        const txt = inner().trim();
        return txt ? `<u>${txt}</u>` : '';
      }
      case 'S':
      case 'STRIKE': {
        const txt = inner().trim();
        return txt ? `~~${txt}~~` : '';
      }
      case 'CODE': {
        if (el.parentElement?.tagName.toUpperCase() === 'PRE') return inner();
        const txt = inner().trim();
        return txt ? `\`${txt}\`` : '';
      }
      case 'PRE': {
        const txt = (el.textContent || '').trim();
        return txt ? `\n\`\`\`\n${txt}\n\`\`\`\n\n` : '';
      }
      case 'BLOCKQUOTE': {
        const lines = inner().trim().split('\n').filter(Boolean);
        return lines.length ? `\n${lines.map((l) => `> ${l}`).join('\n')}\n\n` : '';
      }
      case 'UL': {
        const items = Array.from(el.children).map((li) => walk(li, { ordered: false, index: 0 }));
        return `\n${items.join('')}\n`;
      }
      case 'OL': {
        const items = Array.from(el.children).map((li, idx) => walk(li, { ordered: true, index: idx + 1 }));
        return `\n${items.join('')}\n`;
      }
      case 'LI': {
        const prefix = listCtx?.ordered ? `${listCtx.index}. ` : '- ';
        const txt = inner().trim().replace(/\n+/g, ' ');
        return txt ? `${prefix}${txt}\n` : '';
      }
      case 'P':
      case 'DIV': {
        const txt = inner().trim();
        return txt ? `${txt}\n\n` : '\n';
      }
      default:
        return inner();
    }
  };

  return walk(doc.body)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function exportNoteAsMarkdown(note: UserLearningNote, moduleLabel: string): void {
  const title = note.title.trim() || 'Catatan Tanpa Judul';
  const bodyMd = htmlToMarkdown(note.contentHtml);
  const md = [
    `# ${title}`,
    '',
    `- **Sumber:** AI Navigator · Maxy Academy`,
    `- **Modul:** ${moduleLabel}`,
    `- **Diperbarui:** ${formatNoteDate(note.updatedAt)}`,
    '',
    '---',
    '',
    bodyMd || '*(Catatan kosong)*',
    '',
  ].join('\n');

  triggerDownload(md, 'text/markdown;charset=utf-8', `${makeSafeFilename(title)}.md`);
}

export function exportNoteAsWord(note: UserLearningNote, moduleLabel: string, authorName?: string): void {
  const title = escapeHtml(note.title.trim() || 'Catatan Tanpa Judul');
  const safeMod = escapeHtml(moduleLabel);
  const safeAuthor = escapeHtml(authorName || 'Peserta AI Navigator');
  const dateStr = escapeHtml(formatNoteDate(note.updatedAt));
  const bodyHtml = sanitizeNoteHtml(note.contentHtml) || '<p><em>(Catatan kosong)</em></p>';

  const html = `<!DOCTYPE html>
<html lang="id" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<title>${title}</title>
<style>
  @page { size: A4; margin: 20mm; }
  body { font-family: Calibri, 'Segoe UI', Arial, sans-serif; color: #17212F; line-height: 1.65; font-size: 11.5pt; margin: 0; }
  .doc-header { border-bottom: 2px solid #A94F00; padding-bottom: 10px; margin-bottom: 18px; }
  .doc-brand { font-size: 9.5pt; font-weight: bold; color: #A94F00; text-transform: uppercase; letter-spacing: 0.06em; }
  .doc-title { font-size: 20pt; font-weight: bold; color: #17212F; margin: 4px 0 6px 0; }
  .doc-meta { font-size: 9.5pt; color: #475569; }
  h1 { font-size: 16pt; color: #17212F; margin: 16px 0 6px 0; }
  h2 { font-size: 13.5pt; color: #17212F; margin: 14px 0 5px 0; }
  h3 { font-size: 12pt; color: #17212F; margin: 12px 0 4px 0; }
  p { margin: 0 0 8px 0; }
  ul, ol { margin: 6px 0 10px 22px; }
  li { margin-bottom: 4px; }
  blockquote { border-left: 3px solid #FFB034; background-color: #FFFBEB; padding: 8px 12px; margin: 10px 0; font-style: italic; color: #17212F; }
  pre, code { font-family: Consolas, 'Courier New', monospace; background-color: #F1F5F9; border: 1px solid #D7DEE7; }
  pre { padding: 10px 12px; white-space: pre-wrap; font-size: 10pt; margin: 10px 0; }
  code { padding: 1px 4px; font-size: 10pt; }
  hr { border: none; border-top: 1px solid #CBD5E1; margin: 14px 0; }
</style>
</head>
<body>
  <div class="doc-header">
    <div class="doc-brand">AI Navigator · Maxy Academy: Catatan Pembelajaran</div>
    <h1 class="doc-title">${title}</h1>
    <div class="doc-meta">Modul: <strong>${safeMod}</strong> &nbsp;|&nbsp; Penulis: <strong>${safeAuthor}</strong> &nbsp;|&nbsp; Diperbarui: ${dateStr}</div>
  </div>
  <div class="doc-body">${bodyHtml}</div>
</body>
</html>`;

  triggerDownload('\ufeff' + html, 'application/msword;charset=utf-8', `${makeSafeFilename(note.title)}.doc`);
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/<\/?u>/g, '');
}

/**
 * Export note directly as a clean, multi-page A4 PDF using jsPDF.
 */
export async function exportNoteAsPdf(
  note: UserLearningNote,
  moduleLabel: string,
  authorName?: string
): Promise<void> {
  const { default: jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;
  let y = 20;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 18) {
      doc.addPage();
      y = 20;
    }
  };

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(169, 79, 0);
  doc.text('AI NAVIGATOR · MAXY ACADEMY: CATATAN PEMBELAJARAN', margin, y);
  y += 6.5;

  const title = note.title.trim() || 'Catatan Tanpa Judul';
  doc.setFontSize(17);
  doc.setTextColor(23, 33, 47);
  const titleLines = doc.splitTextToSize(title, maxWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 1;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const metaLine = `Modul: ${moduleLabel}  |  Penulis: ${authorName || 'Peserta AI Navigator'}  |  ${formatNoteDate(note.updatedAt)}`;
  const metaLines = doc.splitTextToSize(metaLine, maxWidth);
  doc.text(metaLines, margin, y);
  y += metaLines.length * 4.5 + 3;

  doc.setDrawColor(255, 176, 52);
  doc.setLineWidth(0.7);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;

  const md = htmlToMarkdown(sanitizeNoteHtml(note.contentHtml));
  if (!md) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(11);
    doc.setTextColor(100, 116, 139);
    doc.text('(Catatan kosong)', margin, y);
    doc.save(`${makeSafeFilename(title)}.pdf`);
    return;
  }

  const mdLines = md.split('\n');
  let i = 0;
  while (i < mdLines.length) {
    const line = mdLines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.trim() === '---') {
      ensureSpace(6);
      doc.setDrawColor(215, 222, 231);
      doc.setLineWidth(0.35);
      doc.line(margin, y + 1, pageWidth - margin, y + 1);
      y += 6;
      i++;
      continue;
    }

    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < mdLines.length && !mdLines[i].startsWith('```')) {
        codeLines.push(mdLines[i]);
        i++;
      }
      i++;
      const text = codeLines.join('\n').trim();
      if (text) {
        doc.setFont('courier', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(23, 33, 47);
        const wrapped = doc.splitTextToSize(text, maxWidth - 8);
        const boxH = wrapped.length * 4.6 + 5;
        ensureSpace(boxH + 3);
        doc.setFillColor(241, 245, 249);
        doc.rect(margin, y - 3, maxWidth, boxH, 'F');
        doc.text(wrapped, margin + 4, y + 1.5);
        y += boxH + 3;
      }
      continue;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const size = level === 1 ? 14 : level === 2 ? 12.5 : 11.5;
      const lh = level === 1 ? 6.2 : 5.6;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(size);
      doc.setTextColor(23, 33, 47);
      const wrapped = doc.splitTextToSize(stripInlineMarkdown(headingMatch[2]), maxWidth);
      ensureSpace(wrapped.length * lh + 4);
      y += 2;
      doc.text(wrapped, margin, y);
      y += wrapped.length * lh + 2.5;
      i++;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < mdLines.length && mdLines[i].startsWith('> ')) {
        quoteLines.push(stripInlineMarkdown(mdLines[i].slice(2)));
        i++;
      }
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(10.5);
      doc.setTextColor(51, 65, 85);
      const wrapped = doc.splitTextToSize(quoteLines.join(' '), maxWidth - 8);
      const boxH = wrapped.length * 5.2 + 4;
      ensureSpace(boxH + 3);
      doc.setFillColor(255, 251, 235);
      doc.rect(margin, y - 3, maxWidth, boxH, 'F');
      doc.setDrawColor(255, 176, 52);
      doc.setLineWidth(1);
      doc.line(margin, y - 3, margin, y - 3 + boxH);
      doc.text(wrapped, margin + 4.5, y + 1.5);
      y += boxH + 3;
      continue;
    }

    const listMatch = line.match(/^(\d+\.|-)\s+(.*)$/);
    if (listMatch) {
      const prefix = listMatch[1] === '-' ? '•' : listMatch[1];
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10.8);
      doc.setTextColor(23, 33, 47);
      const wrapped = doc.splitTextToSize(stripInlineMarkdown(listMatch[2]), maxWidth - 7);
      ensureSpace(wrapped.length * 5.3 + 2);
      doc.text(prefix, margin + 1.5, y);
      doc.text(wrapped, margin + 7, y);
      y += wrapped.length * 5.3 + 1.5;
      i++;
      continue;
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.8);
    doc.setTextColor(23, 33, 47);
    const wrapped = doc.splitTextToSize(stripInlineMarkdown(line), maxWidth);
    ensureSpace(wrapped.length * 5.4 + 2.5);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 5.4 + 2.5;
    i++;
  }

  doc.save(`${makeSafeFilename(title)}.pdf`);
}
