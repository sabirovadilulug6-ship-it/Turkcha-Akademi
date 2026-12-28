import { RotateCcw, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { QUIZ_WIDGETS_I18N } from '../lib/app-ui-i18n';
import type { MatchingPairFeedback } from '../types/academy';

const TURKISH_CHARS = ['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü'];

interface TurkishCharStripProps {
  onInsert: (char: string) => void;
}

export function TurkishCharStrip({ onInsert }: TurkishCharStripProps) {
  const { lang } = useLanguage();
  const qw = QUIZ_WIDGETS_I18N[lang];
  return (
    <div className="flex flex-wrap items-center gap-1.5 pt-1">
      <span className="text-[11px] font-medium text-[#9A8D84] mr-1">{qw.turkishCharsLabel}</span>
      {TURKISH_CHARS.map((ch) => (
        <button
          key={ch}
          type="button"
          onClick={() => onInsert(ch)}
          className="px-2 py-0.5 text-xs font-semibold text-[#2C221E] bg-[#F4EEE7] border border-[#E8DFD6] rounded hover:bg-[#2C221E] hover:text-white transition-colors cursor-pointer"
        >
          {ch}
        </button>
      ))}
    </div>
  );
}

interface SentenceBuilderWidgetProps {
  shuffledWords: string[];
  value: string;
  onChange: (nextSentence: string) => void;
  disabled?: boolean;
  isRight?: boolean;
  checked?: boolean;
  correctAnswer?: string;
  onSpeakCorrect?: (text: string) => void;
}

export function SentenceBuilderWidget({
  shuffledWords,
  value,
  onChange,
  disabled = false,
  isRight = false,
  checked = false,
  correctAnswer,
  onSpeakCorrect,
}: SentenceBuilderWidgetProps) {
  const { lang } = useLanguage();
  const qw = QUIZ_WIDGETS_I18N[lang];
  // Track exact indices of picked chips from shuffledWords (handles duplicate words cleanly)
  const [pickedIndices, setPickedIndices] = useState<number[]>(() => {
    if (!value.trim()) return [];
    const tokens = value.trim().split(/\s+/);
    const used = new Set<number>();
    const idxs: number[] = [];
    for (const tok of tokens) {
      const found = shuffledWords.findIndex((w, i) => !used.has(i) && w === tok);
      if (found !== -1) {
        used.add(found);
        idxs.push(found);
      }
    }
    return idxs;
  });

  const emitIndices = (next: number[]) => {
    setPickedIndices(next);
    onChange(next.map((i) => shuffledWords[i]).join(' '));
  };

  const handlePick = (idx: number) => {
    if (disabled || pickedIndices.includes(idx)) return;
    emitIndices([...pickedIndices, idx]);
  };

  const handleRemove = (pos: number) => {
    if (disabled) return;
    emitIndices(pickedIndices.filter((_, i) => i !== pos));
  };

  const handleClear = () => {
    if (disabled) return;
    emitIndices([]);
  };

  const pickedSet = new Set(pickedIndices);

  return (
    <div className="space-y-3">
      {/* Assembled Sentence Drop Zone */}
      <div
        className={`min-h-[54px] p-3 rounded-lg border-2 border-dashed flex flex-wrap items-center gap-2 transition-colors ${
          checked
            ? isRight
              ? 'border-emerald-500 bg-emerald-50/50'
              : pickedIndices.length === 0
                ? 'border-[#C99B2E] bg-[#C99B2E]/10'
                : 'border-[#B85C4F] bg-[#B85C4F]/5'
            : 'border-[#D9CFC5] bg-[#FBF8F5]'
        }`}
      >
        {pickedIndices.length === 0 ? (
          <span className="text-xs text-[#9A8D84]">
            {qw.sentencePlaceholder}
          </span>
        ) : (
          pickedIndices.map((wordIdx, pos) => (
            <button
              key={`${wordIdx}-${pos}`}
              type="button"
              onClick={() => handleRemove(pos)}
              title={qw.removeWordTitle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#1A355C] transition-colors cursor-pointer"
            >
              <span className="text-[10px] text-white/70 tabular-nums">{pos + 1}</span>
              {shuffledWords[wordIdx]}
            </button>
          ))
        )}
      </div>

      {/* Word Bank */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {shuffledWords.map((word, idx) => {
            const isUsed = pickedSet.has(idx);
            return (
              <button
                key={`${word}-${idx}`}
                type="button"
                disabled={isUsed || disabled}
                onClick={() => handlePick(idx)}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg border transition-colors ${
                  isUsed
                    ? 'border-[#E8DFD6] bg-[#F4EEE7] text-[#DDD4CB] cursor-default'
                    : 'border-[#D9CFC5] bg-white text-[#2C221E] hover:border-[#2C221E] hover:bg-[#FBF8F5] cursor-pointer'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>

        {pickedIndices.length > 0 && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#7D7067] hover:text-[#B85C4F] shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {qw.clearBtn}
          </button>
        )}
      </div>

      {checked && correctAnswer && onSpeakCorrect && (
        <button
          type="button"
          onClick={() => onSpeakCorrect(correctAnswer)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2C221E] bg-white border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5 text-[#B85C4F]" />
          {qw.listenCorrectBtn}
        </button>
      )}
    </div>
  );
}

const PAIR_BADGE_STYLES = [
  'bg-[#2C221E] text-white border-[#2C221E]',
  'bg-emerald-700 text-white border-emerald-700',
  'bg-[#727760] text-white border-[#727760]',
  'bg-[#B85C4F] text-white border-[#B85C4F]',
];

const PAIR_ROW_STYLES = [
  'border-[#2C221E] bg-[#2C221E]/5',
  'border-emerald-600 bg-emerald-50/70',
  'border-[#C99B2E] bg-[#C99B2E]/10',
  'border-[#B85C4F] bg-[#B85C4F]/5',
];

interface MatchingWidgetProps {
  leftItems: Array<{ text: string; audioTextTr?: string }>;
  rightItems: string[];
  value: string; // JSON stringified Record<string, string> mapping leftIndex -> rightText
  onChange: (jsonMap: string) => void;
  pairFeedback?: MatchingPairFeedback[];
  onSpeak?: (text: string) => void;
}

export function MatchingWidget({
  leftItems,
  rightItems,
  value,
  onChange,
  pairFeedback,
  onSpeak,
}: MatchingWidgetProps) {
  const { lang } = useLanguage();
  const qw = QUIZ_WIDGETS_I18N[lang];
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);

  let pairs: Record<string, string> = {};
  try {
    const parsed = JSON.parse(value || '{}') as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      pairs = parsed as Record<string, string>;
    }
  } catch {
    pairs = {};
  }

  const updatePairs = (next: Record<string, string>) => {
    onChange(Object.keys(next).length > 0 ? JSON.stringify(next) : '');
  };

  const handleClickLeft = (idx: number) => {
    if (pairFeedback) return;
    if (selectedLeft === idx) {
      setSelectedLeft(null);
      return;
    }
    setSelectedLeft(idx);
  };

  const handleClickRight = (rightText: string) => {
    if (pairFeedback) return;
    if (selectedLeft === null) {
      // Allow clicking a paired right item to unpair it
      const existingLeft = Object.keys(pairs).find((k) => pairs[k] === rightText);
      if (existingLeft !== undefined) {
        const next = { ...pairs };
        delete next[existingLeft];
        updatePairs(next);
      }
      return;
    }
    const next = { ...pairs };
    // Ensure 1-to-1 matching by clearing any previous left pointing to rightText
    for (const k of Object.keys(next)) {
      if (next[k] === rightText) delete next[k];
    }
    next[String(selectedLeft)] = rightText;
    updatePairs(next);
    setSelectedLeft(null);
  };

  const handleReset = () => {
    if (pairFeedback) return;
    setSelectedLeft(null);
    updatePairs({});
  };

  const getRightAssignedLeftIdx = (rightText: string): number | null => {
    const key = Object.keys(pairs).find((k) => pairs[k] === rightText);
    return key !== undefined ? Number(key) : null;
  };

  const pairedCount = Object.keys(pairs).length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7D7067]">
        <span>
          {selectedLeft !== null
            ? qw.matchingSelectRight(selectedLeft + 1)
            : qw.matchingHint}
        </span>
        {pairedCount > 0 && !pairFeedback && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 font-semibold text-[#7D7067] hover:text-[#B85C4F] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {qw.clearPairsBtn(pairedCount, leftItems.length)}
          </button>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {/* Left Column (Turkish) */}
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9A8D84]">
            {qw.turkishCol}
          </p>
          {leftItems.map((item, idx) => {
            const isSelected = selectedLeft === idx;
            const isPaired = pairs[String(idx)] !== undefined;
            const fb = pairFeedback?.[idx];
            let style = 'border-[#E8DFD6] bg-white text-[#2C221E] hover:border-[#2C221E]';
            if (fb) {
              style = fb.isCorrect
                ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                : 'border-[#B85C4F] bg-[#B85C4F]/5 text-[#8F0A20]';
            } else if (isSelected) {
              style = 'border-[#2C221E] bg-[#2C221E] text-white shadow-sm';
            } else if (isPaired) {
              style = PAIR_ROW_STYLES[idx % PAIR_ROW_STYLES.length] + ' text-[#2C221E]';
            }
            return (
              <div
                key={idx}
                onClick={() => handleClickLeft(idx)}
                className={`p-3 rounded-lg border text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-full border text-[11px] font-bold inline-flex items-center justify-center shrink-0 tabular-nums ${
                      isSelected
                        ? 'bg-white text-[#2C221E] border-white'
                        : isPaired
                          ? PAIR_BADGE_STYLES[idx % PAIR_BADGE_STYLES.length]
                          : 'bg-[#F4EEE7] text-[#7D7067] border-[#E8DFD6]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{item.text}</span>
                </div>
                {item.audioTextTr && onSpeak && (
                  <button
                    type="button"
                    aria-label={qw.listenLabel}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeak(item.audioTextTr!);
                    }}
                    className={`p-1 rounded shrink-0 cursor-pointer ${
                      isSelected
                        ? 'text-white/90 hover:bg-white/15'
                        : 'text-[#B85C4F] hover:bg-[#B85C4F]/10'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column (Uzbek) */}
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9A8D84]">
            {qw.translationCol}
          </p>
          {rightItems.map((rightText, rIdx) => {
            const assignedLeft = getRightAssignedLeftIdx(rightText);
            const isPaired = assignedLeft !== null;
            let style = 'border-[#E8DFD6] bg-white text-[#4E423B] hover:border-[#2C221E]';
            if (pairFeedback && assignedLeft !== null) {
              const fb = pairFeedback[assignedLeft];
              style = fb?.isCorrect
                ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                : 'border-[#B85C4F] bg-[#B85C4F]/5 text-[#8F0A20]';
            } else if (isPaired) {
              style = PAIR_ROW_STYLES[assignedLeft % PAIR_ROW_STYLES.length] + ' text-[#2C221E]';
            } else if (selectedLeft !== null) {
              style = 'border-[#D9CFC5] bg-[#FBF8F5] text-[#2C221E] hover:border-[#2C221E]';
            }
            return (
              <button
                key={`${rightText}-${rIdx}`}
                type="button"
                onClick={() => handleClickRight(rightText)}
                className={`w-full text-left p-3 rounded-lg border text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
              >
                <span className="leading-snug">{rightText}</span>
                {isPaired && (
                  <span
                    className={`w-5 h-5 rounded-full border text-[11px] font-bold inline-flex items-center justify-center shrink-0 tabular-nums ${
                      PAIR_BADGE_STYLES[assignedLeft % PAIR_BADGE_STYLES.length]
                    }`}
                  >
                    {assignedLeft + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {pairFeedback && (
        <div className="pt-2 space-y-1 text-xs">
          {pairFeedback.map((pf, i) => (
            <p
              key={i}
              className={pf.isCorrect ? 'text-emerald-700 font-medium' : 'text-[#944237] font-medium'}
            >
              {i + 1}. {pf.left} → {pf.isCorrect ? `${qw.correctLabel} (${pf.correctRight})` : `${qw.correctAnswerLabel}: "${pf.correctRight}"`}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
