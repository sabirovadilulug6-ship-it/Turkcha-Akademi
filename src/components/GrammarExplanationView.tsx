import { ChevronLeft, ChevronRight, Layers, List } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { getSectionIcon } from './LessonMotionLabs';

interface GrammarExplanationViewProps {
  content: string;
  lessonId?: string;
  renderSectionVisual?: (title: string, index: number) => React.ReactNode;
}

interface ExplanationSection {
  title: string;
  lines: string[];
}

function findClosingDoubleStar(text: string, from: number): number {
  let i = from;
  while (i < text.length - 1) {
    if (text[i] === '*' && text[i + 1] === '*') {
      // Avoid splitting a run of 3+ stars prematurely: closing '**' sits at the end of '**' or inside '***'
      return i;
    }
    i++;
  }
  return -1;
}

function findClosingSingleStar(text: string, from: number): number {
  let i = from;
  while (i < text.length) {
    if (text[i] === '*') {
      if (text[i + 1] === '*') {
        // Skip nested **...** pair so *ev**im*** closes on the final single '*'
        const closeBold = findClosingDoubleStar(text, i + 2);
        if (closeBold !== -1) {
          i = closeBold + 2;
          continue;
        }
        return -1;
      }
      return i;
    }
    i++;
  }
  return -1;
}

function renderInline(text: string, onDark = false, nested = false): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let key = 0;
  let i = 0;
  let buf = '';

  const strongClass = onDark ? 'font-semibold text-white' : 'font-semibold text-[#2C221E]';
  const strongItalicClass = onDark
    ? 'font-semibold italic text-white'
    : 'font-semibold italic text-[#2C221E]';
  const emClass = onDark ? 'italic text-white/90' : 'italic text-[#2C221E]/90';

  const flush = () => {
    if (buf) {
      nodes.push(buf);
      buf = '';
    }
  };

  while (i < text.length) {
    // Handle ***...*** (bold+italic) or ***word** rest.* (italic containing bold)
    if (text.startsWith('***', i)) {
      const closeTriple = text.indexOf('***', i + 3);
      const closeDouble = findClosingDoubleStar(text, i + 3);
      if (closeDouble !== -1 && (closeTriple === -1 || closeDouble < closeTriple)) {
        // Case like "***Pazartesi** toplantı var.*"
        const closeSingle = findClosingSingleStar(text, closeDouble + 2);
        if (closeSingle !== -1) {
          flush();
          const boldPart = text.slice(i + 3, closeDouble);
          const restPart = text.slice(closeDouble + 2, closeSingle);
          nodes.push(
            <em key={key++} className={emClass}>
              <strong className={strongItalicClass}>{boldPart}</strong>
              {renderInline(restPart, onDark, true)}
            </em>,
          );
          i = closeSingle + 1;
          continue;
        }
      }
      if (closeTriple !== -1 && closeTriple > i + 3) {
        flush();
        const inner = text.slice(i + 3, closeTriple);
        nodes.push(
          <strong key={key++} className={strongItalicClass}>
            {renderInline(inner, onDark, true)}
          </strong>,
        );
        i = closeTriple + 3;
        continue;
      }
    }

    // Handle **...** (bold)
    if (text.startsWith('**', i)) {
      const closeDouble = findClosingDoubleStar(text, i + 2);
      if (closeDouble !== -1 && closeDouble > i + 2) {
        flush();
        const inner = text.slice(i + 2, closeDouble);
        nodes.push(
          <strong key={key++} className={nested ? strongItalicClass : strongClass}>
            {renderInline(inner, onDark, true)}
          </strong>,
        );
        i = closeDouble + 2;
        continue;
      }
    }

    // Handle *...* (italic, allowing nested **...** inside like *ev**im**, anne**m***)
    if (text[i] === '*' && text[i + 1] !== '*') {
      const closeSingle = findClosingSingleStar(text, i + 1);
      if (closeSingle !== -1 && closeSingle > i + 1) {
        flush();
        const inner = text.slice(i + 1, closeSingle);
        nodes.push(
          <em key={key++} className={emClass}>
            {renderInline(inner, onDark, true)}
          </em>,
        );
        i = closeSingle + 1;
        continue;
      }
    }

    buf += text[i];
    i++;
  }

  flush();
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

function renderMarkdownBlocks(lines: string[]): React.ReactNode[] {
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i]!;
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Subheading: #### ...
    if (trimmed.startsWith('#### ')) {
      blocks.push(
        <h4
          key={blockKey++}
          className="text-sm sm:text-[15px] font-semibold text-[#2C221E] pt-3 first:pt-0 flex items-center gap-2"
        >
          <span className="h-2 w-2 rounded-full bg-[#B85C4F] shrink-0" aria-hidden="true" />
          <span>{renderInline(trimmed.slice(5).trim())}</span>
        </h4>
      );
      i++;
      continue;
    }

    // Callout / Note: > ...
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i]!.trim().startsWith('>')) {
        quoteLines.push(lines[i]!.trim().replace(/^>\s?/, ''));
        i++;
      }
      const joined = quoteLines.join(' ');
      const isWarning = /^(diqqat|koʻp uchraydigan|muhim xato|eslatma:|внимание|осторожно|важная ошибка|примечание:|warning|attention|common mistake|note:|dikkat|önemli hata|not:|диққат|хатои|диққат|ескерту|назар|diqqət|qeyd:)/i.test(joined.trim());
      blocks.push(
        <div
          key={blockKey++}
          className={`rounded-r-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${
            isWarning ? 'grammar-callout-warning' : 'grammar-callout-note'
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
    if (trimmed.startsWith('|') && i + 1 < lines.length && isSeparatorLine(lines[i + 1]!)) {
      const headers = parseTableCells(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i]!.trim().startsWith('|')) {
        rows.push(parseTableCells(lines[i]!));
        i++;
      }
      blocks.push(
        <div key={blockKey++} className="overflow-x-auto rounded-xl border border-[#E8DFD6]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#2C221E] text-white">
                {headers.map((h, hi) => (
                  <th
                    key={hi}
                    className="px-3.5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap border-b border-white/15"
                  >
                    {renderInline(h, true)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-[#FBF8F5]'}>
                  {headers.map((_, ci) => (
                    <td
                      key={ci}
                      className="px-3.5 py-2.5 text-[#4E423B] align-top border-t border-[#F1EAE2] leading-relaxed"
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

    // Bullet list: - ... (with optional indented continuation lines like translation underneath)
    if (trimmed.startsWith('- ')) {
      const items: Array<{ text: string; subLines: string[] }> = [];
      while (i < lines.length && lines[i]!.trim().startsWith('- ')) {
        const mainText = lines[i]!.trim().slice(2);
        const subLines: string[] = [];
        i++;
        while (
          i < lines.length &&
          lines[i]!.trim() !== '' &&
          /^\s+/.test(lines[i]!) &&
          !lines[i]!.trim().startsWith('- ') &&
          !lines[i]!.trim().startsWith('#') &&
          !lines[i]!.trim().startsWith('>') &&
          !lines[i]!.trim().startsWith('|')
        ) {
          subLines.push(lines[i]!.trim());
          i++;
        }
        items.push({ text: mainText, subLines });
      }
      blocks.push(
        <ul key={blockKey++} className="space-y-3 pl-1">
          {items.map((item, ii) => (
            <li
              key={ii}
              className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#4E423B] leading-relaxed"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B85C4F]"
                aria-hidden="true"
              />
              <div className="space-y-1 min-w-0">
                <div>{renderInline(item.text)}</div>
                {item.subLines.map((sub, si) => (
                  <p
                    key={si}
                    className="text-xs sm:text-[13px] text-[#6B5E56] bg-[#FBF8F5] border-l-2 border-[#B85C4F]/45 pl-2.5 py-1 rounded-r-md leading-relaxed"
                  >
                    {renderInline(sub)}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list: 1. ...
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i]!.trim())) {
        items.push(lines[i]!.trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol key={blockKey++} className="space-y-2 pl-1">
          {items.map((item, ii) => (
            <li
              key={ii}
              className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#4E423B] leading-relaxed"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#ECE4DC] text-xs font-semibold text-[#2C221E] mt-0.5 tabular-nums">
                {ii + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i]!.trim() !== '' &&
      !lines[i]!.trim().startsWith('#### ') &&
      !lines[i]!.trim().startsWith('>') &&
      !lines[i]!.trim().startsWith('- ') &&
      !/^\d+\.\s+/.test(lines[i]!.trim()) &&
      !(lines[i]!.trim().startsWith('|') && i + 1 < lines.length && isSeparatorLine(lines[i + 1]!))
    ) {
      paraLines.push(lines[i]!.trim());
      i++;
    }
    blocks.push(
      <p key={blockKey++} className="text-sm sm:text-[15px] text-[#4E423B] leading-relaxed">
        {renderInline(paraLines.join(' '))}
      </p>
    );
  }

  return blocks;
}

const INTRO_TITLE_BY_LANG: Record<string, string> = {
  uz: 'Mavzu kirishi',
  ru: 'Введение',
  en: 'Introduction',
  tg: 'Муқаддима',
  kaa: 'Kirisiw',
  kk: 'Кіріспе',
  az: 'Giriş',
  tr: 'Giriş',
};

export function splitExplanationSections(content: string, lang = 'uz'): ExplanationSection[] {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const sections: ExplanationSection[] = [];
  let current: ExplanationSection = { title: INTRO_TITLE_BY_LANG[lang] || 'Introduction', lines: [] };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('### ')) {
      if (current.lines.some((l) => l.trim().length > 0)) {
        sections.push(current);
      }
      current = { title: trimmed.slice(4).trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }

  if (current.lines.some((l) => l.trim().length > 0)) {
    sections.push(current);
  }

  return sections;
}

export const GrammarExplanationView: React.FC<GrammarExplanationViewProps> = ({
  content,
  lessonId,
  renderSectionVisual,
}) => {
  const { t, lang } = useLanguage();
  const sections = useMemo(() => splitExplanationSections(content, lang), [content, lang]);
  const [viewMode, setViewMode] = useState<'step' | 'all'>('step');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setActiveStep(0);
  }, [lessonId]);

  const safeStep = Math.min(activeStep, Math.max(0, sections.length - 1));
  const showStepControls = sections.length > 1;
  const progressPercent =
    sections.length > 0 ? Math.round(((safeStep + 1) / sections.length) * 100) : 100;

  if (!showStepControls) {
    const single = sections[0];
    return (
      <div className="space-y-4 max-w-4xl">
        {single && renderSectionVisual?.(single.title, 0)}
        {single && renderMarkdownBlocks(single.lines)}
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Step-by-step toolbar + progress */}
      <div className="rounded-2xl border border-[#E6DCD1] bg-[#FBF8F5] p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D7067]">
              {t.lesson.stepByStepLabel}
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#2C221E] tabular-nums">
              {viewMode === 'step'
                ? `${safeStep + 1} ${t.lesson.stepOfLabel} / ${sections.length} ${t.lesson.stepsWord}`
                : `${sections.length} ${t.lesson.allStepsOpenLabel}`}
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-white border border-[#E0D6CA]">
            <button
              type="button"
              onClick={() => setViewMode('step')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'step'
                  ? 'bg-[#2C221E] text-white'
                  : 'text-[#6B5E56] hover:text-[#2C221E]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t.lesson.viewStepMode}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-[#2C221E] text-white'
                  : 'text-[#6B5E56] hover:text-[#2C221E]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>{t.lesson.viewAllMode}</span>
            </button>
          </div>
        </div>

        {/* Visual Progress Bar */}
        {viewMode === 'step' && (
          <div className="h-1.5 w-full rounded-full bg-[#E8DFD6] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#B85C4F] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        {/* Clickable Step Roadmap Pills */}
        <div className="flex flex-wrap gap-1.5">
          {sections.map((sec, idx) => {
            const isCurrent = viewMode === 'step' && idx === safeStep;
            const isDone = viewMode === 'step' && idx < safeStep;
            const shortTitle = sec.title.length > 34 ? `${sec.title.slice(0, 32)}…` : sec.title;
            const StepIcon = getSectionIcon(sec.title);
            return (
              <button
                key={`${sec.title}-${idx}`}
                type="button"
                onClick={() => {
                  setViewMode('step');
                  setActiveStep(idx);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#2C221E] text-white border-[#2C221E]'
                    : isDone
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-white text-[#4E423B] border-[#E0D6CA] hover:border-[#2C221E]/40'
                }`}
              >
                <StepIcon className="w-3.5 h-3.5 shrink-0 opacity-85" />
                <span className="tabular-nums font-semibold">{idx + 1}.</span>
                <span>{shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Display */}
      {viewMode === 'step' ? (
        <article className="rounded-2xl border border-[#E6DCD1] bg-white p-5 sm:p-7 shadow-[0_12px_30px_-24px_rgba(34,23,19,0.22)] space-y-4">
          <div className="flex items-start gap-3 pb-3 border-b border-[#EFE7DE]">
            {(() => {
              const ActiveIcon = getSectionIcon(sections[safeStep]!.title);
              return (
                <span className="lesson-float inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2C221E] text-white shadow-sm">
                  <ActiveIcon className="w-4 h-4" />
                </span>
              );
            })()}
            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7D7067] tabular-nums">
                {safeStep + 1} / {sections.length}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#2C221E] leading-snug">
                {renderInline(sections[safeStep]!.title)}
              </h3>
            </div>
          </div>

          {renderSectionVisual?.(sections[safeStep]!.title, safeStep)}

          <div className="space-y-4">{renderMarkdownBlocks(sections[safeStep]!.lines)}</div>

          {/* Step Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-5 mt-2 border-t border-[#EFE7DE]">
            <button
              type="button"
              disabled={safeStep === 0}
              onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border border-[#DDD2C6] text-[#2C221E] bg-[#FBF8F5] hover:bg-[#F1EAE1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t.lesson.prevStep}</span>
            </button>

            <span className="text-xs font-medium text-[#7D7067] tabular-nums">
              {safeStep + 1} / {sections.length}
            </span>

            <button
              type="button"
              disabled={safeStep >= sections.length - 1}
              onClick={() => setActiveStep((prev) => Math.min(sections.length - 1, prev + 1))}
              className="clay-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>{t.lesson.nextStep}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      ) : (
        <div className="space-y-5">
          {sections.map((sec, idx) => {
            const SecIcon = getSectionIcon(sec.title);
            return (
              <article
                key={`${sec.title}-${idx}`}
                className="rounded-2xl border border-[#E6DCD1] bg-white p-5 sm:p-6 shadow-[0_10px_26px_-22px_rgba(34,23,19,0.2)] space-y-4"
              >
                <div className="flex items-start gap-3 pb-3 border-b border-[#EFE7DE]">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#2C221E] text-white">
                    <SecIcon className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#2C221E] leading-snug">
                    <span className="mr-1.5 text-sm font-sans font-semibold text-[#7D7067] tabular-nums">
                      {idx + 1}.
                    </span>
                    {renderInline(sec.title)}
                  </h3>
                </div>
                {renderSectionVisual?.(sec.title, idx)}
                <div className="space-y-4">{renderMarkdownBlocks(sec.lines)}</div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
