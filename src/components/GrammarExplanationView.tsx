import React from 'react';

interface GrammarExplanationViewProps {
  content: string;
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('***') && token.endsWith('***')) {
      nodes.push(
        <strong key={key++} className="font-semibold italic text-[#0B1F3A]">
          {token.slice(3, -3)}
        </strong>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key++} className="font-semibold text-[#0B1F3A]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key++} className="italic text-[#0B1F3A]/90">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function parseTableCells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isSeparatorLine(line: string): boolean {
  return /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(line.trim());
}

export const GrammarExplanationView: React.FC<GrammarExplanationViewProps> = ({ content }) => {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Section heading: ### ...
    if (trimmed.startsWith('### ')) {
      blocks.push(
        <h3
          key={blockKey++}
          className="font-display text-lg font-semibold text-[#0B1F3A] pt-4 first:pt-0 pb-1.5 border-b border-slate-200/80"
        >
          {renderInline(trimmed.slice(4).trim())}
        </h3>
      );
      i++;
      continue;
    }

    // Subheading: #### ...
    if (trimmed.startsWith('#### ')) {
      blocks.push(
        <h4
          key={blockKey++}
          className="text-sm sm:text-[15px] font-semibold text-[#0B1F3A] pt-2"
        >
          {renderInline(trimmed.slice(5).trim())}
        </h4>
      );
      i++;
      continue;
    }

    // Callout / Note: > ...
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const joined = quoteLines.join(' ');
      const isWarning = /^(diqqat|koʻp uchraydigan|muhim xato|eslatma:)/i.test(joined.trim());
      blocks.push(
        <div
          key={blockKey++}
          className={`rounded-r-lg border-l-4 px-4 py-3 text-sm leading-relaxed ${
            isWarning
              ? 'border-[#C8102E] bg-[#FFF5F5] text-slate-800'
              : 'border-[#9E7311] bg-[#FFFBEB] text-slate-800'
          }`}
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-1.5' : ''}>
              {renderInline(ql)}
            </p>
          ))}
        </div>
      );
      continue;
    }

    // Markdown table
    if (trimmed.startsWith('|') && i + 1 < lines.length && isSeparatorLine(lines[i + 1])) {
      const headers = parseTableCells(trimmed);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseTableCells(lines[i]));
        i++;
      }
      blocks.push(
        <div key={blockKey++} className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#0B1F3A] text-white">
                {headers.map((h, hi) => (
                  <th
                    key={hi}
                    className="px-3.5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap border-b border-slate-200"
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                  {headers.map((_, ci) => (
                    <td
                      key={ci}
                      className="px-3.5 py-2.5 text-slate-700 align-top border-t border-slate-100 leading-relaxed"
                    >
                      {renderInline(row[ci] ?? '')}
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

    // Bullet list: - ...
    if (trimmed.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={blockKey++} className="space-y-2 pl-1">
          {items.map((item, ii) => (
            <li key={ii} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" aria-hidden="true" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list: 1. ...
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol key={blockKey++} className="space-y-2 pl-1">
          {items.map((item, ii) => (
            <li key={ii} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#F1F5F9] text-xs font-semibold text-[#0B1F3A] mt-0.5 tabular-nums">
                {ii + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph (group consecutive plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('### ') &&
      !lines[i].trim().startsWith('#### ') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('- ') &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !(lines[i].trim().startsWith('|') && i + 1 < lines.length && isSeparatorLine(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={blockKey++} className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
        {renderInline(paraLines.join(' '))}
      </p>
    );
  }

  return <div className="space-y-4 max-w-4xl">{blocks}</div>;
};
