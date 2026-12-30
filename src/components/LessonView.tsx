import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Languages,
  Loader2,
  Mic,
  MicOff,
  PenLine,
  Play,
  RefreshCw,
  RotateCw,
  Search,
  Square,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { apiRequest } from '../lib/api';
import { useLanguage } from '../lib/i18n';
import { LESSON_UI_TEMPLATES, translateLessonCategory } from '../lib/lesson-ui-templates';
import { getLocalizedLessonSummary, getLocalizedLessonTitle } from '../lib/lesson-catalog-i18n';
import {
  hasStaticReadingTranslation,
  hasStaticSpeakingTranslation,
  hasStaticTaskTranslation,
  hasStaticWritingTranslation,
  localizeReadingTask,
  localizeSpeakingTask,
  localizeWritingModelUz,
  localizeWritingTask,
  type TranslatedLessonTasksClient,
} from '../lib/lesson-tasks-i18n';
import {
  inferSpeakerGender,
  speakTurkishText,
  stopActiveAudio,
  type TurkishVoiceGender,
} from '../lib/audio';
import { LEVEL_IMAGES } from '../lib/images';
import { GrammarExplanationView, splitExplanationSections } from './GrammarExplanationView';
import {
  DailyGreetingsStrip,
  FullAlphabetStrip,
  LessonVisualHero,
  SpecialLettersStrip,
  VowelHarmonyVisualCard,
  VowelPronunciationGuide,
  YumusakGVisualLab,
} from './LessonVisualGuide';
import {
  InteractiveLessonFlashcards,
  LessonAnimatedBanner,
} from './LessonMotionLabs';
import {
  MatchingWidget,
  SentenceBuilderWidget,
  TurkishCharStrip,
} from './InteractiveQuizWidgets';
import type {
  ExerciseCheckResult,
  GrammarQuizCheckResult,
  GrammarQuizQuestion,
  GrammarQuizResponse,
  Lesson,
  ListeningCheckResult,
  ReadingCheckResult,
  RoleplayCheckResult,
  SpeakingAudioAnalyzeResponse,
  SpeakingCheckResult,
  TranslatedLessonContent,
  UserProfile,
  VocabQuizCheckResult,
  VocabQuizQuestion,
  VocabQuizResponse,
  WritingCheckResult,
  WritingModelAnswer,
} from '../types/academy';

const lessonTranslationCache = new Map<string, TranslatedLessonContent>();

function normAnswerTr(s: string): string {
  return s
    .normalize('NFC')
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('tr-TR')
    .trim();
}

function isSameAnswer(a: string, b: string): boolean {
  const na = normAnswerTr(a);
  const nb = normAnswerTr(b);
  return na.length > 0 && nb.length > 0 && na === nb;
}

function isMatchingComplete(rawValue: string, expectedCount: number): boolean {
  if (!rawValue.trim() || expectedCount <= 0) return false;
  try {
    const parsed = JSON.parse(rawValue) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
    return Object.keys(parsed as Record<string, string>).length >= expectedCount;
  } catch {
    return false;
  }
}

function formatFeedbackLine(
  prefix: string,
  correctAnswer: string,
  explanationUz: string,
): string {
  const cleanCorrect = correctAnswer.trim();
  const cleanExp = explanationUz.trim();
  const quoteEnd = /[.!?…]$/.test(cleanCorrect) ? `"${cleanCorrect}"` : `"${cleanCorrect}".`;
  if (!cleanExp) return `${prefix}: ${quoteEnd}`;
  return `${prefix}: ${quoteEnd} ${cleanExp}`;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function formatRecordSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function pickRecorderMimeType(): string {
  if (typeof window === 'undefined' || typeof window.MediaRecorder === 'undefined') {
    return '';
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const type of candidates) {
    try {
      if (window.MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    } catch {
      // Continue checking fallbacks
    }
  }
  return '';
}

function blobToBase64(blob: Blob, errorMessage = 'Audio read error.'): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error(errorMessage));
    reader.readAsDataURL(blob);
  });
}

interface LessonViewProps {
  lessonId: string;
  user: UserProfile | null;
  isCompleted: boolean;
  masteredVocabIds: string[];
  prevLessonId: string | null;
  nextLessonId: string | null;
  onBack: () => void;
  onOpenLesson: (id: string) => void;
  onRequireAuth: () => void;
  onProgressUpdated: (msg?: string) => void;
}

type LessonTab = 'grammar' | 'vocab' | 'dialogue' | 'reading' | 'writing' | 'speaking' | 'exercises';

export function LessonView({
  lessonId,
  user,
  isCompleted,
  masteredVocabIds,
  prevLessonId,
  nextLessonId,
  onBack,
  onOpenLesson,
  onRequireAuth,
  onProgressUpdated,
}: LessonViewProps) {
  const { lang, t, currentLanguage } = useLanguage();
  const ui = LESSON_UI_TEMPLATES[lang];
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [translatedLesson, setTranslatedLesson] = useState<TranslatedLessonContent | null>(null);
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState('');
  const [showOriginalUz, setShowOriginalUz] = useState(false);
  const [translateRetryKey, setTranslateRetryKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<LessonTab>('grammar');

  useEffect(() => {
    setShowOriginalUz(false);
    setTranslateError('');
    if (!lesson || lang === 'uz') {
      setTranslatedLesson(null);
      setTranslating(false);
      return;
    }
    const cacheKey = `${lesson.id}:${lang}`;
    const hit = lessonTranslationCache.get(cacheKey);
    if (hit && translateRetryKey === 0) {
      setTranslatedLesson(hit);
      setTranslating(false);
      return;
    }
    let active = true;
    setTranslating(true);
    apiRequest<TranslatedLessonContent>(
      `/api/lessons/${encodeURIComponent(lesson.id)}/translate`,
      {
        method: 'POST',
        body: { language: lang },
      },
    )
      .then((res) => {
        if (!active) return;
        lessonTranslationCache.set(cacheKey, res);
        setTranslatedLesson(res);
      })
      .catch(() => {
        if (!active) return;
        setTranslatedLesson(null);
        setTranslateError(t.lesson.translateError);
      })
      .finally(() => {
        if (active) setTranslating(false);
      });
    return () => {
      active = false;
    };
  }, [lesson, lang, translateRetryKey, t.lesson.translateError]);

  const originalSections = useMemo(
    () => (lesson ? splitExplanationSections(lesson.grammarExplanationUz) : []),
    [lesson],
  );

  const displayLesson = useMemo<Lesson | null>(() => {
    if (!lesson) return null;
    if (lang === 'uz' || showOriginalUz) return lesson;
    const fallbackTitle = getLocalizedLessonTitle(lesson.id, lesson.titleUz, lang);
    const fallbackSummary = getLocalizedLessonSummary(lesson.id, lesson.summaryUz, lang);
    const fallbackCategory = translateLessonCategory(lesson.categoryUz, lang);
    if (!translatedLesson) {
      return {
        ...lesson,
        titleUz: fallbackTitle,
        summaryUz: fallbackSummary,
        categoryUz: fallbackCategory,
        grammarTitleUz: fallbackTitle,
      };
    }
    const vocabMap = new Map(translatedLesson.vocabulary.map((v) => [v.id, v]));
    return {
      ...lesson,
      titleUz: translatedLesson.title || fallbackTitle,
      summaryUz: translatedLesson.summary || fallbackSummary,
      categoryUz: translatedLesson.category || fallbackCategory,
      grammarTitleUz: translatedLesson.grammarTitle || fallbackTitle,
      grammarExplanationUz:
        translatedLesson.grammarExplanation || lesson.grammarExplanationUz,
      grammarExamples: lesson.grammarExamples.map((ex, i) => {
        const tr = translatedLesson.grammarExamples[i];
        return tr
          ? { ...ex, uz: tr.uz || ex.uz, noteUz: tr.noteUz ?? ex.noteUz }
          : ex;
      }),
      vocabulary: lesson.vocabulary.map((v) => {
        const tr = vocabMap.get(v.id);
        return tr
          ? {
              ...v,
              meaningUz: tr.meaningUz || v.meaningUz,
              exampleUz: tr.exampleUz || v.exampleUz,
            }
          : v;
      }),
      dialogue: lesson.dialogue.map((d, i) => {
        const trLine = translatedLesson.dialogue[i];
        return trLine ? { ...d, textUz: trLine } : d;
      }),
      listeningTranslationUz:
        translatedLesson.listeningTranslation || lesson.listeningTranslationUz,
    };
  }, [lesson, lang, showOriginalUz, translatedLesson]);
  const [showUzbekDialogue, setShowUzbekDialogue] = useState(true);
  const [showListeningTranscript, setShowListeningTranscript] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.85 | 1.0>(1.0);
  const [playingFullDialogue, setPlayingFullDialogue] = useState(false);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [audioError, setAudioError] = useState('');
  const dialogueAbortRef = useRef(false);
  const [vocabSearch, setVocabSearch] = useState('');
  const [vocabFilter, setVocabFilter] = useState<'all' | 'learning' | 'mastered'>('all');
  const [listenSelectedMap, setListenSelectedMap] = useState<Record<number, number>>({});
  const [listenResultMap, setListenResultMap] = useState<Record<number, ListeningCheckResult>>({});
  const [showReadingTranslation, setShowReadingTranslation] = useState(false);
  const [readingSelectedMap, setReadingSelectedMap] = useState<Record<number, number>>({});
  const [readingResultMap, setReadingResultMap] = useState<Record<number, ReadingCheckResult>>({});
  const [writingDraft, setWritingDraft] = useState('');
  const [writingResult, setWritingResult] = useState<WritingCheckResult | null>(null);
  const [writingModel, setWritingModel] = useState<WritingModelAnswer | null>(null);
  const [showWritingModelUz, setShowWritingModelUz] = useState(false);
  const [checkingWriting, setCheckingWriting] = useState(false);
  const [writingError, setWritingError] = useState('');
  const [translatedTasks, setTranslatedTasks] = useState<TranslatedLessonTasksClient | null>(null);
  const [translatingTasks, setTranslatingTasks] = useState(false);
  const taskTranslateAttemptRef = useRef<string>('');
  const writingTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [recordingKey, setRecordingKey] = useState<string | null>(null);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [analyzingKey, setAnalyzingKey] = useState<string | null>(null);
  const [recordedAudioUrls, setRecordedAudioUrls] = useState<Record<string, string>>({});
  const [playingRecordedKey, setPlayingRecordedKey] = useState<string | null>(null);
  const [recordingNotice, setRecordingNotice] = useState<Record<string, string>>({});
  const [speakingTranscripts, setSpeakingTranscripts] = useState<Record<number, string>>({});
  const [speakingResults, setSpeakingResults] = useState<Record<number, SpeakingCheckResult>>({});
  const [speakingError, setSpeakingError] = useState('');
  const [showRoleplayTranslation, setShowRoleplayTranslation] = useState(false);
  const [showRoleplayReplies, setShowRoleplayReplies] = useState(false);
  const [roleplayAnswer, setRoleplayAnswer] = useState('');
  const [roleplayResult, setRoleplayResult] = useState<RoleplayCheckResult | null>(null);
  const [checkingRoleplay, setCheckingRoleplay] = useState(false);
  const [roleplayError, setRoleplayError] = useState('');
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);
  const playbackAudioRef = useRef<HTMLAudioElement | null>(null);
  const recordedUrlsRef = useRef<Record<string, string>>({});
  const browserTranscriptRef = useRef('');
  const recognitionDoneRef = useRef<(() => void) | null>(null);
  const cancelRecordingRef = useRef(false);
  const activeLessonIdRef = useRef(lessonId);
  const [exercisePart, setExercisePart] = useState<'grammar' | 'vocab'>('grammar');
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({});
  const [exerciseResult, setExerciseResult] = useState<ExerciseCheckResult | null>(null);
  const [checkingExercises, setCheckingExercises] = useState(false);
  const [exerciseError, setExerciseError] = useState('');
  const [grammarQuizQuestions, setGrammarQuizQuestions] = useState<GrammarQuizQuestion[]>([]);
  const [grammarQuizSeed, setGrammarQuizSeed] = useState(0);
  const [grammarQuizLoading, setGrammarQuizLoading] = useState(false);
  const [grammarQuizAnswers, setGrammarQuizAnswers] = useState<Record<string, string>>({});
  const [grammarQuizResult, setGrammarQuizResult] = useState<GrammarQuizCheckResult | null>(null);
  const [checkingGrammarQuiz, setCheckingGrammarQuiz] = useState(false);
  const [grammarQuizError, setGrammarQuizError] = useState('');
  const [vocabQuizQuestions, setVocabQuizQuestions] = useState<VocabQuizQuestion[]>([]);
  const [vocabQuizSeed, setVocabQuizSeed] = useState(0);
  const [vocabQuizLoading, setVocabQuizLoading] = useState(false);
  const [vocabQuizAnswers, setVocabQuizAnswers] = useState<Record<string, string>>({});
  const [vocabQuizResult, setVocabQuizResult] = useState<VocabQuizCheckResult | null>(null);
  const [checkingVocabQuiz, setCheckingVocabQuiz] = useState(false);
  const [vocabQuizError, setVocabQuizError] = useState('');
  const [completing, setCompleting] = useState(false);
  const [localDone, setLocalDone] = useState(isCompleted);
  const [localMastered, setLocalMastered] = useState<string[]>(masteredVocabIds);

  useEffect(() => {
    setLocalDone(isCompleted);
  }, [isCompleted]);

  useEffect(() => {
    setLocalMastered(masteredVocabIds);
  }, [masteredVocabIds]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setTab('grammar');
    setListenSelectedMap({});
    setListenResultMap({});
    setShowReadingTranslation(false);
    setReadingSelectedMap({});
    setReadingResultMap({});
    try {
      const savedDraft = localStorage.getItem(`turkacademy_writing_${lessonId}`) || '';
      setWritingDraft(savedDraft);
    } catch {
      setWritingDraft('');
    }
    setWritingResult(null);
    setWritingModel(null);
    setShowWritingModelUz(false);
    setWritingError('');
    activeLessonIdRef.current = lessonId;
    cancelRecordingRef.current = true;
    if (recordTimerRef.current !== null) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    mediaRecorderRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore abort errors
      }
      recognitionRef.current = null;
    }
    if (playbackAudioRef.current) {
      playbackAudioRef.current.pause();
      playbackAudioRef.current = null;
    }
    Object.values(recordedUrlsRef.current).forEach((url) => URL.revokeObjectURL(url));
    recordedUrlsRef.current = {};
    setRecordedAudioUrls({});
    setPlayingRecordedKey(null);
    setRecordingNotice({});
    setRecordSeconds(0);
    setAnalyzingKey(null);
    setRecordingKey(null);
    setSpeakingTranscripts({});
    setSpeakingResults({});
    setSpeakingError('');
    setShowRoleplayTranslation(false);
    setShowRoleplayReplies(false);
    setRoleplayAnswer('');
    setRoleplayResult(null);
    setCheckingRoleplay(false);
    setRoleplayError('');
    setExercisePart('grammar');
    setExerciseAnswers({});
    setExerciseResult(null);
    setExerciseError('');
    setGrammarQuizQuestions([]);
    setGrammarQuizSeed(0);
    setGrammarQuizLoading(false);
    setGrammarQuizAnswers({});
    setGrammarQuizResult(null);
    setGrammarQuizError('');
    setVocabQuizQuestions([]);
    setVocabQuizSeed(0);
    setVocabQuizLoading(false);
    setVocabQuizAnswers({});
    setVocabQuizResult(null);
    setVocabQuizError('');
    setAudioError('');
    setShowListeningTranscript(false);
    setPlayingFullDialogue(false);
    setSpeakingKey(null);
    dialogueAbortRef.current = true;
    setVocabSearch('');
    setVocabFilter('all');
    stopActiveAudio();

    const langParam = lang !== 'uz' ? `?lang=${encodeURIComponent(lang)}` : '';
    apiRequest<{ lesson: Lesson; translated?: TranslatedLessonContent | null }>(
      `/api/lessons/${encodeURIComponent(lessonId)}${langParam}`
    )
      .then((res) => {
        if (cancelled) return;
        if (res.translated && lang !== 'uz') {
          lessonTranslationCache.set(`${res.lesson.id}:${lang}`, res.translated);
          setTranslatedLesson(res.translated);
          setTranslating(false);
        }
        setLesson(res.lesson);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : ui.lessonNotFound);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      dialogueAbortRef.current = true;
      cancelRecordingRef.current = true;
      if (recordTimerRef.current !== null) {
        window.clearInterval(recordTimerRef.current);
        recordTimerRef.current = null;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore stop errors
        }
      }
      mediaRecorderRef.current = null;
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore abort errors
        }
        recognitionRef.current = null;
      }
      if (playbackAudioRef.current) {
        playbackAudioRef.current.pause();
        playbackAudioRef.current = null;
      }
      Object.values(recordedUrlsRef.current).forEach((url) => URL.revokeObjectURL(url));
      recordedUrlsRef.current = {};
      stopActiveAudio();
    };
  }, [lessonId]);

  const stopRecordedPlayback = () => {
    if (playbackAudioRef.current) {
      playbackAudioRef.current.pause();
      playbackAudioRef.current = null;
    }
    setPlayingRecordedKey(null);
  };

  const handleStopAudio = () => {
    dialogueAbortRef.current = true;
    stopActiveAudio();
    stopRecordedPlayback();
    setPlayingFullDialogue(false);
    setSpeakingKey(null);
  };

  const handleSpeak = async (
    key: string,
    text: string,
    mode: 'word' | 'sentence' | 'dialogue' = 'sentence',
    gender: TurkishVoiceGender = 'female'
  ) => {
    dialogueAbortRef.current = true;
    setPlayingFullDialogue(false);
    setSpeakingKey(key);
    setAudioError('');
    try {
      await speakTurkishText(text, mode, mode === 'word' ? 1.0 : playbackSpeed, gender);
    } catch (err) {
      setAudioError(
        err instanceof Error ? err.message : ui.audioReadError
      );
    } finally {
      setSpeakingKey((prev) => (prev === key ? null : prev));
    }
  };

  const handlePlayFullDialogue = async () => {
    if (!lesson || lesson.dialogue.length === 0) return;
    if (playingFullDialogue) {
      handleStopAudio();
      return;
    }
    dialogueAbortRef.current = false;
    setPlayingFullDialogue(true);
    setAudioError('');
    try {
      for (let i = 0; i < lesson.dialogue.length; i++) {
        if (dialogueAbortRef.current) break;
        const line = lesson.dialogue[i];
        setSpeakingKey(`d-${i}`);
        await speakTurkishText(
          line.textTr,
          'dialogue',
          playbackSpeed,
          inferSpeakerGender(line.speaker)
        );
        if (dialogueAbortRef.current) break;
        if (i < lesson.dialogue.length - 1) {
          await new Promise((r) => setTimeout(r, 450));
        }
      }
    } catch (err) {
      if (!dialogueAbortRef.current) {
        setAudioError(
          err instanceof Error ? err.message : ui.audioReadError
        );
      }
    } finally {
      setPlayingFullDialogue(false);
      setSpeakingKey(null);
    }
  };

  const handleToggleVocab = async (vocabId: string) => {
    if (!user) {
      onRequireAuth();
      return;
    }
    try {
      const res = await apiRequest<{ mastered: boolean }>('/api/vocab/toggle-mastered', {
        method: 'POST',
        body: { vocabId },
      });
      setLocalMastered((prev) =>
        res.mastered ? [...new Set([...prev, vocabId])] : prev.filter((id) => id !== vocabId)
      );
      onProgressUpdated();
    } catch (err) {
      onProgressUpdated(err instanceof Error ? err.message : ui.saveError);
    }
  };

  const handleCheckListening = async (questionIndex: number, optionIndex: number) => {
    if (!lesson) return;
    setListenSelectedMap((prev) => ({ ...prev, [questionIndex]: optionIndex }));
    try {
      const res = await apiRequest<ListeningCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/listening/check`,
        {
          method: 'POST',
          body: { selectedIndex: optionIndex, questionIndex },
        }
      );
      setListenResultMap((prev) => ({ ...prev, [questionIndex]: res }));
    } catch {
      setListenResultMap((prev) => {
        const next = { ...prev };
        delete next[questionIndex];
        return next;
      });
    }
  };

  const handleResetListening = () => {
    setListenSelectedMap({});
    setListenResultMap({});
  };

  const handleCheckReading = async (questionIndex: number, optionIndex: number) => {
    if (!lesson) return;
    setReadingSelectedMap((prev) => ({ ...prev, [questionIndex]: optionIndex }));
    try {
      const res = await apiRequest<ReadingCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/reading/check`,
        {
          method: 'POST',
          body: { selectedIndex: optionIndex, questionIndex },
        }
      );
      setReadingResultMap((prev) => ({ ...prev, [questionIndex]: res }));
    } catch {
      setReadingResultMap((prev) => {
        const next = { ...prev };
        delete next[questionIndex];
        return next;
      });
    }
  };

  const handleResetReading = () => {
    setReadingSelectedMap({});
    setReadingResultMap({});
  };

  const handleWritingDraftChange = (val: string) => {
    setWritingDraft(val);
    setWritingError('');
    try {
      if (val.trim()) {
        localStorage.setItem(`turkacademy_writing_${lessonId}`, val);
      } else {
        localStorage.removeItem(`turkacademy_writing_${lessonId}`);
      }
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleInsertIntoWriting = (snippet: string) => {
    const el = writingTextareaRef.current;
    if (!el) {
      handleWritingDraftChange(writingDraft ? `${writingDraft} ${snippet}` : snippet);
      return;
    }
    const start = el.selectionStart ?? writingDraft.length;
    const end = el.selectionEnd ?? writingDraft.length;
    const before = writingDraft.slice(0, start);
    const after = writingDraft.slice(end);
    const needsSpace =
      snippet.length > 1 && before.length > 0 && !/\s$/.test(before);
    const inserted = needsSpace ? ` ${snippet}` : snippet;
    const nextVal = `${before}${inserted}${after}`;
    handleWritingDraftChange(nextVal);
    requestAnimationFrame(() => {
      el.focus();
      const caret = start + inserted.length;
      el.setSelectionRange(caret, caret);
    });
  };

  const handleCheckWriting = async () => {
    if (!lesson) return;
    if (!writingDraft.trim()) {
      setWritingError(ui.speakingNeedInput);
      return;
    }
    setCheckingWriting(true);
    setWritingError('');
    try {
      const res = await apiRequest<WritingCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/writing/check`,
        {
          method: 'POST',
          body: { text: writingDraft, lang },
        }
      );
      setWritingResult(res);
      setWritingModel({
        modelAnswerTr: res.modelAnswerTr,
        modelAnswerUz: res.modelAnswerUz,
      });
    } catch (err) {
      setWritingError(
        err instanceof Error ? err.message : ui.exercisesCheckError
      );
    } finally {
      setCheckingWriting(false);
    }
  };

  const handleShowWritingModel = async () => {
    if (!lesson) return;
    if (writingModel) {
      setWritingModel(null);
      return;
    }
    setWritingError('');
    try {
      const res = await apiRequest<WritingModelAnswer>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/writing/model?lang=${encodeURIComponent(lang)}`
      );
      setWritingModel(res);
    } catch (err) {
      setWritingError(
        err instanceof Error ? err.message : ui.exercisesGrammarLoadError
      );
    }
  };

  const handleClearWriting = () => {
    handleWritingDraftChange('');
    setWritingResult(null);
    setWritingError('');
  };

  const clearRecordTimer = () => {
    if (recordTimerRef.current !== null) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
  };

  const stopMediaStream = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  const revokeAllRecordedUrls = () => {
    Object.values(recordedUrlsRef.current).forEach((url) => URL.revokeObjectURL(url));
    recordedUrlsRef.current = {};
    setRecordedAudioUrls({});
  };

  const handlePlayRecorded = (target: string) => {
    if (playingRecordedKey === target) {
      stopRecordedPlayback();
      return;
    }
    const url = recordedAudioUrls[target];
    if (!url) return;
    handleStopAudio();
    const audio = new Audio(url);
    playbackAudioRef.current = audio;
    setPlayingRecordedKey(target);
    audio.onended = () => {
      if (playbackAudioRef.current === audio) {
        playbackAudioRef.current = null;
      }
      setPlayingRecordedKey(null);
    };
    audio.onerror = () => {
      if (playbackAudioRef.current === audio) {
        playbackAudioRef.current = null;
      }
      setPlayingRecordedKey(null);
      setSpeakingError(ui.audioReadError);
    };
    audio.play().catch(() => {
      if (playbackAudioRef.current === audio) {
        playbackAudioRef.current = null;
      }
      setPlayingRecordedKey(null);
      setSpeakingError(ui.audioReadError);
    });
  };

  const handleStopRecording = (discard = false) => {
    cancelRecordingRef.current = discard;
    clearRecordTimer();
    if (recognitionRef.current) {
      try {
        if (discard) {
          recognitionRef.current.abort();
        } else {
          recognitionRef.current.stop();
        }
      } catch {
        // Ignore stop/abort errors
      }
      if (discard) {
        recognitionRef.current = null;
      }
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    } else {
      stopMediaStream();
    }
    setRecordingKey(null);
    setRecordSeconds(0);
  };

  const handleCheckSpeaking = async (phraseIndex: number, textOverride?: string) => {
    if (!lesson) return;
    const text = (textOverride ?? speakingTranscripts[phraseIndex] ?? '').trim();
    if (!text) {
      setSpeakingError(ui.speakingNeedInput);
      return;
    }
    setSpeakingError('');
    try {
      const res = await apiRequest<SpeakingCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/speaking/check`,
        {
          method: 'POST',
          body: { phraseIndex, transcript: text, lang },
        }
      );
      setSpeakingResults((prev) => ({ ...prev, [phraseIndex]: res }));
    } catch (err) {
      setSpeakingError(
        err instanceof Error ? err.message : ui.speakingCheckError
      );
    }
  };

  const handleCheckRoleplay = async (textOverride?: string) => {
    if (!lesson) return;
    const text = (textOverride ?? roleplayAnswer).trim();
    if (!text) {
      setRoleplayError(ui.speakingRoleplayNeedInput);
      return;
    }
    setCheckingRoleplay(true);
    setRoleplayError('');
    try {
      const res = await apiRequest<RoleplayCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/speaking/roleplay/check`,
        {
          method: 'POST',
          body: { answer: text, lang },
        }
      );
      setRoleplayResult(res);
    } catch (err) {
      setRoleplayError(
        err instanceof Error ? err.message : ui.speakingRoleplayCheckError
      );
    } finally {
      setCheckingRoleplay(false);
    }
  };

  const analyzeRecordedAudio = async (
    target: string,
    blob: Blob,
    mimeType: string,
    phraseIndex: number | undefined,
    browserTranscript: string,
    startedLessonId: string
  ) => {
    if (activeLessonIdRef.current !== startedLessonId) return;
    setAnalyzingKey(target);
    setRecordingNotice((prev) => {
      const next = { ...prev };
      delete next[target];
      return next;
    });
    if (typeof phraseIndex !== 'number') {
      setRoleplayError('');
    }
    try {
      const audioBase64 = await blobToBase64(blob, ui.audioReadError);
      const res = await apiRequest<SpeakingAudioAnalyzeResponse>(
        `/api/lessons/${encodeURIComponent(startedLessonId)}/speaking/analyze-audio`,
        {
          method: 'POST',
          body: {
            audioBase64,
            mimeType: mimeType || blob.type || 'audio/webm',
            phraseIndex,
            browserTranscript: browserTranscript || undefined,
            lang,
          },
        }
      );
      if (activeLessonIdRef.current !== startedLessonId) return;

      if (res.transcript) {
        if (typeof phraseIndex === 'number') {
          setSpeakingTranscripts((prev) => ({ ...prev, [phraseIndex]: res.transcript }));
        } else {
          setRoleplayAnswer(res.transcript);
        }
      }
      if (typeof phraseIndex === 'number' && res.checkResult) {
        setSpeakingResults((prev) => ({ ...prev, [phraseIndex]: res.checkResult! }));
      }
      if (typeof phraseIndex !== 'number' && res.roleplayResult) {
        setRoleplayResult(res.roleplayResult);
      }

      if (res.source === 'none') {
        setRecordingNotice((prev) => ({
          ...prev,
          [target]: ui.speakingRecordedNoStt,
        }));
      }
    } catch {
      if (activeLessonIdRef.current !== startedLessonId) return;
      if (browserTranscript.trim()) {
        if (typeof phraseIndex === 'number') {
          await handleCheckSpeaking(phraseIndex, browserTranscript);
        } else {
          setRoleplayAnswer(browserTranscript.trim());
          await handleCheckRoleplay(browserTranscript.trim());
        }
      } else {
        setRecordingNotice((prev) => ({
          ...prev,
          [target]: ui.speakingRecordedManual,
        }));
      }
    } finally {
      if (activeLessonIdRef.current === startedLessonId) {
        setAnalyzingKey((prev) => (prev === target ? null : prev));
      }
    }
  };

  const handleStartRecording = async (target: string, phraseIndex?: number) => {
    if (recordingKey === target) {
      handleStopRecording(false);
      return;
    }
    if (!lesson) return;
    handleStopAudio();
    handleStopRecording(true);
    setSpeakingError('');
    setRecordingNotice((prev) => {
      const next = { ...prev };
      delete next[target];
      return next;
    });

    const hasMediaRecorder =
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof window !== 'undefined' &&
      typeof window.MediaRecorder !== 'undefined';

    if (!hasMediaRecorder) {
      // Fallback: browser SpeechRecognition only
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setSpeakingError(ui.speakingUnsupported);
        return;
      }
      cancelRecordingRef.current = false;
      browserTranscriptRef.current = '';
      try {
        const recognition = new Ctor();
        recognition.lang = 'tr-TR';
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;
        recognition.continuous = false;
        recognition.onresult = (event) => {
          const parts: string[] = [];
          for (let i = 0; i < event.results.length; i++) {
            const item = event.results[i]?.[0]?.transcript;
            if (item) parts.push(item);
          }
          browserTranscriptRef.current = parts.join(' ').trim();
          if (typeof phraseIndex === 'number') {
            setSpeakingTranscripts((prev) => ({
              ...prev,
              [phraseIndex]: browserTranscriptRef.current,
            }));
          } else {
            setRoleplayAnswer(browserTranscriptRef.current);
          }
        };
        recognition.onerror = (event) => {
          if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            setSpeakingError(ui.speakingMicDenied);
          }
          setRecordingKey(null);
          recognitionRef.current = null;
        };
        recognition.onend = () => {
          setRecordingKey(null);
          recognitionRef.current = null;
          const finalText = browserTranscriptRef.current.trim();
          if (!cancelRecordingRef.current && finalText) {
            if (typeof phraseIndex === 'number') {
              void handleCheckSpeaking(phraseIndex, finalText);
            } else {
              void handleCheckRoleplay(finalText);
            }
          }
        };
        recognitionRef.current = recognition;
        setRecordingKey(target);
        recognition.start();
      } catch {
        setRecordingKey(null);
        setSpeakingError(ui.speakingMicStartError);
      }
      return;
    }

    const startedLessonId = lesson.id;
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setSpeakingError(ui.speakingMicDenied);
      } else {
        setSpeakingError(ui.speakingMicMissing);
      }
      return;
    }

    if (activeLessonIdRef.current !== startedLessonId) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }

    cancelRecordingRef.current = false;
    browserTranscriptRef.current = '';
    mediaStreamRef.current = stream;
    audioChunksRef.current = [];

    const preferredMime = pickRecorderMimeType();
    let recorder: MediaRecorder;
    try {
      recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);
    } catch {
      try {
        recorder = new MediaRecorder(stream);
      } catch {
        stopMediaStream();
        setSpeakingError(ui.speakingRecorderStartError);
        return;
      }
    }

    // Start parallel browser SpeechRecognition (optional, silent if unsupported)
    const Ctor = getSpeechRecognitionCtor();
    if (Ctor) {
      try {
        const recognition = new Ctor();
        recognition.lang = 'tr-TR';
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;
        recognition.continuous = true;
        recognition.onresult = (event) => {
          const parts: string[] = [];
          for (let i = 0; i < event.results.length; i++) {
            const item = event.results[i]?.[0]?.transcript;
            if (item) parts.push(item);
          }
          const combined = parts.join(' ').trim();
          browserTranscriptRef.current = combined;
          if (combined) {
            if (typeof phraseIndex === 'number') {
              setSpeakingTranscripts((prev) => ({ ...prev, [phraseIndex]: combined }));
            } else {
              setRoleplayAnswer(combined);
            }
          }
        };
        recognition.onerror = () => {
          // Ignore SpeechRecognition errors since MediaRecorder is active
        };
        recognition.onend = () => {
          recognitionRef.current = null;
          if (recognitionDoneRef.current) {
            const cb = recognitionDoneRef.current;
            recognitionDoneRef.current = null;
            cb();
          }
        };
        recognitionRef.current = recognition;
        recognition.start();
      } catch {
        recognitionRef.current = null;
      }
    }

    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        audioChunksRef.current.push(event.data);
      }
    };

    recorder.onstop = async () => {
      clearRecordTimer();
      stopMediaStream();
      mediaRecorderRef.current = null;
      setRecordingKey(null);
      setRecordSeconds(0);

      if (cancelRecordingRef.current || activeLessonIdRef.current !== startedLessonId) {
        audioChunksRef.current = [];
        return;
      }

      const chunks = audioChunksRef.current;
      audioChunksRef.current = [];
      if (chunks.length === 0) {
        setSpeakingError(ui.speakingNoAudio);
        return;
      }

      const mimeType = recorder.mimeType || preferredMime || 'audio/webm';
      const blob = new Blob(chunks, { type: mimeType });
      if (blob.size < 200) {
        setSpeakingError(ui.speakingTooShort);
        return;
      }

      // Store object URL for immediate local playback comparison
      const oldUrl = recordedUrlsRef.current[target];
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      const nextUrl = URL.createObjectURL(blob);
      recordedUrlsRef.current = { ...recordedUrlsRef.current, [target]: nextUrl };
      setRecordedAudioUrls((prev) => ({ ...prev, [target]: nextUrl }));

      // Wait briefly for browser SpeechRecognition to flush its final phrase
      if (recognitionRef.current) {
        await new Promise<void>((resolve) => {
          let settled = false;
          const finish = () => {
            if (!settled) {
              settled = true;
              resolve();
            }
          };
          recognitionDoneRef.current = finish;
          try {
            recognitionRef.current?.stop();
          } catch {
            finish();
          }
          window.setTimeout(finish, 350);
        });
      }

      await analyzeRecordedAudio(
        target,
        blob,
        mimeType,
        phraseIndex,
        browserTranscriptRef.current.trim(),
        startedLessonId
      );
    };

    mediaRecorderRef.current = recorder;
    setRecordingKey(target);
    setRecordSeconds(0);
    recordTimerRef.current = window.setInterval(() => {
      setRecordSeconds((prev) => {
        if (prev + 1 >= 30) {
          handleStopRecording(false);
          return 30;
        }
        return prev + 1;
      });
    }, 1000);

    try {
      recorder.start(250);
    } catch {
      clearRecordTimer();
      stopMediaStream();
      mediaRecorderRef.current = null;
      setRecordingKey(null);
      setSpeakingError(ui.speakingRecorderStartError);
    }
  };

  const handleResetSpeaking = () => {
    handleStopRecording(true);
    stopRecordedPlayback();
    revokeAllRecordedUrls();
    setRecordingNotice({});
    setAnalyzingKey(null);
    setSpeakingTranscripts({});
    setSpeakingResults({});
    setRoleplayAnswer('');
    setRoleplayResult(null);
    setCheckingRoleplay(false);
    setRoleplayError('');
    setSpeakingError('');
  };

  const handleCheckExercises = async () => {
    if (!lesson) return;
    setCheckingExercises(true);
    setExerciseError('');
    try {
      const res = await apiRequest<ExerciseCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/exercises/check`,
        {
          method: 'POST',
          body: { answers: exerciseAnswers },
        }
      );
      setExerciseResult(res);
    } catch (err) {
      setExerciseError(err instanceof Error ? err.message : ui.exercisesCheckError);
    } finally {
      setCheckingExercises(false);
    }
  };

  const quizLoadedLangRef = useRef<{ grammar: string; vocab: string }>({ grammar: '', vocab: '' });

  const loadGrammarQuiz = async (seed: number, targetLang: string = lang) => {
    if (!lesson) return;
    setGrammarQuizLoading(true);
    setGrammarQuizError('');
    setGrammarQuizAnswers({});
    setGrammarQuizResult(null);
    try {
      const res = await apiRequest<GrammarQuizResponse>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/grammar-quiz?seed=${seed}&lang=${encodeURIComponent(targetLang)}`
      );
      quizLoadedLangRef.current.grammar = targetLang;
      setGrammarQuizSeed(res.seed);
      setGrammarQuizQuestions(res.questions);
    } catch (err) {
      setGrammarQuizError(
        err instanceof Error ? err.message : ui.exercisesGrammarLoadError
      );
    } finally {
      setGrammarQuizLoading(false);
    }
  };

  const handleCheckGrammarQuiz = async () => {
    if (!lesson || grammarQuizQuestions.length === 0) return;
    setCheckingGrammarQuiz(true);
    setGrammarQuizError('');
    try {
      const res = await apiRequest<GrammarQuizCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/grammar-quiz/check`,
        {
          method: 'POST',
          body: {
            questionIds: grammarQuizQuestions.map((q) => q.id),
            answers: grammarQuizAnswers,
            lang,
          },
        }
      );
      setGrammarQuizResult(res);
    } catch (err) {
      setGrammarQuizError(
        err instanceof Error ? err.message : ui.exercisesGrammarCheckError
      );
    } finally {
      setCheckingGrammarQuiz(false);
    }
  };

  const loadVocabQuiz = async (seed: number, targetLang: string = lang) => {
    if (!lesson) return;
    setVocabQuizLoading(true);
    setVocabQuizError('');
    setVocabQuizAnswers({});
    setVocabQuizResult(null);
    try {
      const res = await apiRequest<VocabQuizResponse>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/vocab-quiz?seed=${seed}&lang=${encodeURIComponent(targetLang)}`
      );
      quizLoadedLangRef.current.vocab = targetLang;
      setVocabQuizSeed(res.seed);
      setVocabQuizQuestions(res.questions);
    } catch (err) {
      setVocabQuizError(
        err instanceof Error ? err.message : ui.exercisesVocabLoadError
      );
    } finally {
      setVocabQuizLoading(false);
    }
  };

  const handleOpenVocabExercises = () => {
    setExercisePart('vocab');
    if (vocabQuizQuestions.length === 0 && !vocabQuizLoading) {
      void loadVocabQuiz(vocabQuizSeed, lang);
    }
  };

  const handleCheckVocabQuiz = async () => {
    if (!lesson || vocabQuizQuestions.length === 0) return;
    setCheckingVocabQuiz(true);
    setVocabQuizError('');
    try {
      const res = await apiRequest<VocabQuizCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/vocab-quiz/check`,
        {
          method: 'POST',
          body: {
            questionIds: vocabQuizQuestions.map((q) => q.id),
            answers: vocabQuizAnswers,
            lang,
          },
        }
      );
      setVocabQuizResult(res);
    } catch (err) {
      setVocabQuizError(
        err instanceof Error ? err.message : ui.exercisesVocabCheckError
      );
    } finally {
      setCheckingVocabQuiz(false);
    }
  };

  useEffect(() => {
    if (!lesson) return;
    if (
      grammarQuizQuestions.length > 0 &&
      !grammarQuizLoading &&
      quizLoadedLangRef.current.grammar !== lang
    ) {
      void loadGrammarQuiz(grammarQuizSeed, lang);
    }
    if (
      vocabQuizQuestions.length > 0 &&
      !vocabQuizLoading &&
      quizLoadedLangRef.current.vocab !== lang
    ) {
      void loadVocabQuiz(vocabQuizSeed, lang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, lesson?.id]);

  // Automatically fetch & cache translated Okuma/Yazma/Konuşma task packs for any lesson without static pack
  useEffect(() => {
    if (!lesson || lang === 'uz' || showOriginalUz) return;
    if (tab !== 'reading' && tab !== 'writing' && tab !== 'speaking') return;
    if (tab === 'reading' && hasStaticReadingTranslation(lesson.id, lang)) return;
    if (tab === 'writing' && hasStaticWritingTranslation(lesson.id, lang)) return;
    if (tab === 'speaking' && hasStaticSpeakingTranslation(lesson.id, lang)) return;
    if (hasStaticTaskTranslation(lesson.id, lang)) return;
    const key = `${lesson.id}:${lang}`;
    if (translatedTasks && translatedTasks.lessonId === lesson.id && translatedTasks.language === lang) {
      return;
    }
    if (taskTranslateAttemptRef.current === key) return;
    taskTranslateAttemptRef.current = key;
    let cancelled = false;
    setTranslatingTasks(true);
    apiRequest<TranslatedLessonTasksClient>(
      `/api/lessons/${encodeURIComponent(lesson.id)}/tasks/translate`,
      {
        method: 'POST',
        body: { language: lang },
      },
    )
      .then((res) => {
        if (!cancelled) setTranslatedTasks(res);
      })
      .catch(() => {
        // Allow retry when user revisits the tab or switches language
        if (taskTranslateAttemptRef.current === key) {
          taskTranslateAttemptRef.current = '';
        }
      })
      .finally(() => {
        if (!cancelled) setTranslatingTasks(false);
      });
    return () => {
      cancelled = true;
    };
  }, [lesson?.id, lang, tab, showOriginalUz, translatedTasks]);

  const handleCompleteLesson = async () => {
    if (!user) {
      onRequireAuth();
      return;
    }
    if (!lesson) return;
    setCompleting(true);
    try {
      const res = await apiRequest<{
        unlockedAchievements?: Array<{ titleUz: string }>;
      }>(`/api/lessons/${encodeURIComponent(lesson.id)}/complete`, {
        method: 'POST',
        body:
          Object.keys(exerciseAnswers).length > 0 ? { exerciseAnswers } : {},
      });
      setLocalDone(true);
      const achText =
        res.unlockedAchievements && res.unlockedAchievements.length > 0
          ? ` ${ui.newAchievementPrefix} ${res.unlockedAchievements.map((a) => a.titleUz).join(', ')}!`
          : '';
      onProgressUpdated(`${ui.lessonCompletedToast}${achText}`);
    } catch (err) {
      onProgressUpdated(err instanceof Error ? err.message : ui.saveError);
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-sm text-[#7D7067]">
        {ui.loadingLesson}
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <p className="text-sm text-[#B85C4F] mb-4">{error || ui.lessonNotFound}</p>
        <button
          onClick={onBack}
          className="px-4 py-2 text-sm font-medium bg-[#2C221E] text-white rounded-lg cursor-pointer"
        >
          {ui.backToLessons}
        </button>
      </div>
    );
  }

  const exerciseScore = exerciseResult?.score ?? 0;
  const viewLesson = displayLesson || lesson;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 animate-fade-in">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#6B5E56] hover:text-[#2C221E] bg-white/80 border border-[#E8DFD6] rounded-full transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.lesson.backToCurriculum}
        </button>
      </div>

      {/* Multilingual Lesson Adaptation Strip */}
      {lang !== 'uz' && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2D6CA] bg-[#FBF8F5] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-[#4E423B]">
            {translating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#B85C4F] shrink-0" />
                <span className="font-medium">{t.lesson.translatingTitle}</span>
              </>
            ) : translateError ? (
              <>
                <Languages className="w-4 h-4 text-[#944237] shrink-0" />
                <span className="font-medium text-[#944237]">{translateError}</span>
              </>
            ) : (
              <>
                <Languages className="w-4 h-4 text-[#727760] shrink-0" />
                <span className="font-medium">
                  {t.lesson.translatedBadge}{' '}
                  <strong className="text-[#2C221E]">
                    {showOriginalUz ? 'Oʻzbekcha (UZ)' : currentLanguage.nativeName}
                  </strong>
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {translateError && !translating && (
              <button
                type="button"
                onClick={() => setTranslateRetryKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2C221E] text-white font-semibold hover:bg-[#3D312B] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{t.lesson.retryTranslateBtn}</span>
              </button>
            )}
            {translateError && !translating && (
              <button
                type="button"
                onClick={() => setShowOriginalUz((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DED4C8] text-[#2C221E] font-semibold hover:border-[#2C221E]/50 transition-colors cursor-pointer"
              >
                <span>
                  {showOriginalUz ? t.lesson.showTranslatedBtn : t.lesson.showOriginalBtn}
                </span>
              </button>
            )}
            {translatedLesson && !translating && (
              <button
                type="button"
                onClick={() => setShowOriginalUz((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DED4C8] text-[#2C221E] font-semibold hover:border-[#2C221E]/50 transition-colors cursor-pointer"
              >
                <span>
                  {showOriginalUz ? t.lesson.showTranslatedBtn : t.lesson.showOriginalBtn}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Illustrated Lesson Banner */}
      <div className="clay-frame rounded-[30px] overflow-hidden mb-8">
        <div className="bg-white rounded-[22px] overflow-hidden grid md:grid-cols-12 items-stretch">
          <div className="md:col-span-4 aspect-[4/3] md:aspect-auto p-3 sm:p-4 bg-[#FBF8F5] flex">
            <div className="w-full h-full rounded-[18px] overflow-hidden bg-[#F4EEE7] shadow-sm">
              <img
                src={LEVEL_IMAGES[lesson.levelCode]}
                alt={viewLesson.titleUz}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#7D7067] mb-2 tabular-nums">
              {lesson.levelCode}.{lesson.orderInLevel} · {lesson.globalOrder} / 50 · {showOriginalUz ? lesson.categoryUz : (translatedLesson?.category || translateLessonCategory(lesson.categoryUz, lang))} · {lesson.durationMinutes} {t.lesson.minutesShort}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#2C221E] mb-1">
              {lesson.titleTr}
            </h1>
            <p className="text-base font-medium text-[#727760] mb-3">{viewLesson.titleUz}</p>
            <p className="text-sm text-[#6B5E56] leading-relaxed">{viewLesson.summaryUz}</p>
          </div>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#ECE4DC]/70 rounded-full mb-8 w-fit">
        {(
          [
            { id: 'grammar', label: t.lesson.tabGrammar, icon: BookOpen },
            { id: 'vocab', label: `${t.lesson.tabVocab} (${lesson.vocabulary.length})`, icon: Volume2 },
            { id: 'dialogue', label: `${t.lesson.tabDialogue} (${lesson.dialogue.length})`, icon: Headphones },
            ...(lesson.reading
              ? [
                  {
                    id: 'reading' as const,
                    label: `${t.lesson.tabReading} (${lesson.reading.questions.length})`,
                    icon: FileText,
                  },
                ]
              : []),
            ...(lesson.writing
              ? [
                  {
                    id: 'writing' as const,
                    label: t.lesson.tabWriting,
                    icon: PenLine,
                  },
                ]
              : []),
            ...(lesson.speaking
              ? [
                  {
                    id: 'speaking' as const,
                    label: `${t.lesson.tabSpeaking} (${lesson.speaking.phrases.length})`,
                    icon: Mic,
                  },
                ]
              : []),
            {
              id: 'exercises',
              label: `${t.lesson.tabExercises} (${(grammarQuizQuestions.length || 24) + (vocabQuizQuestions.length || Math.min(24, lesson.vocabulary.length))})`,
              icon: CheckCircle2,
            },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                setTab(item.id);
                if (item.id === 'exercises' && grammarQuizQuestions.length === 0 && !grammarQuizLoading) {
                  void loadGrammarQuiz(grammarQuizSeed);
                }
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id ? 'bg-white text-[#2C221E] shadow-sm' : 'text-[#6B5E56] hover:text-[#2C221E]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 sm:p-8 mb-8">
        {audioError && (
          <div className="mb-6 flex items-start justify-between gap-3 px-4 py-3 bg-[#B85C4F]/5 border border-[#B85C4F]/25 rounded-lg text-sm text-[#8F0A20]">
            <span>{audioError}</span>
            <button
              onClick={() => setAudioError('')}
              aria-label={ui.closeLabel}
              className="text-xs font-semibold text-[#B85C4F] hover:underline shrink-0 cursor-pointer"
            >
              {ui.closeLabel}
            </button>
          </div>
        )}
        {tab === 'grammar' && (
          <div className="space-y-6">
            <div>
              <LessonVisualHero
                lesson={viewLesson}
                stepCount={splitExplanationSections(viewLesson.grammarExplanationUz).length}
              />
              <LessonAnimatedBanner
                lesson={viewLesson}
                speakingKey={speakingKey}
                onSpeak={(key, text) => handleSpeak(key, text, 'word')}
              />
              {lang !== 'uz' && !showOriginalUz && !translatedLesson && (translating || translateError) ? (
                <div className="mb-4 rounded-2xl border border-[#E2D6CA] bg-[#FBF8F5] px-5 py-6 text-center space-y-3">
                  {translating ? (
                    <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[#4E423B]">
                      <Loader2 className="w-4 h-4 animate-spin text-[#B85C4F] shrink-0" />
                      <span>{t.lesson.translatingTitle}</span>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm font-medium text-[#944237]">{translateError}</p>
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setTranslateRetryKey((k) => k + 1)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2C221E] text-white text-xs font-semibold hover:bg-[#3D312B] transition-colors cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>{t.lesson.retryTranslateBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowOriginalUz(true)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#DED4C8] text-[#2C221E] text-xs font-semibold hover:border-[#2C221E]/50 transition-colors cursor-pointer"
                        >
                          <span>{t.lesson.showOriginalBtn}</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
              <GrammarExplanationView
                content={viewLesson.grammarExplanationUz}
                lessonId={lesson.id}
                renderSectionVisual={(title, idx) => {
                  const sourceTitle = originalSections[idx]?.title || title;
                  const low = sourceTitle.toLocaleLowerCase('tr-TR');
                  if (lesson.id === 'a1-01' && (low.includes('turk alifbosi') || low.includes('29 ta harf'))) {
                    return (
                      <FullAlphabetStrip
                        speakingKey={speakingKey}
                        onSpeak={(key, text) => handleSpeak(key, text, 'word')}
                      />
                    );
                  }
                  if (lesson.id === 'a1-01' && (low.includes('8 ta unli') || low.includes('unlining guruh'))) {
                    return (
                      <VowelPronunciationGuide
                        speakingKey={speakingKey}
                        onSpeak={(key, text) => handleSpeak(key, text, 'word')}
                      />
                    );
                  }
                  if (lesson.id === 'a1-01' && (low.includes('yumuşak g') || low.includes('ğ'))) {
                    return (
                      <YumusakGVisualLab
                        speakingKey={speakingKey}
                        onSpeak={(key, text) => handleSpeak(key, text, 'word')}
                      />
                    );
                  }
                  if (lesson.id === 'a1-01' && low.includes('farq qiluvchi')) {
                    return (
                      <SpecialLettersStrip
                        speakingKey={speakingKey}
                        onSpeak={(key, text) => handleSpeak(key, text, 'word')}
                      />
                    );
                  }
                  if (lesson.id === 'a1-01' && low.includes('kundalik salomlash')) {
                    return (
                      <DailyGreetingsStrip
                        speakingKey={speakingKey}
                        onSpeak={(key, text) => handleSpeak(key, text, 'sentence')}
                      />
                    );
                  }
                  if (lesson.id === 'a1-02' && (low.includes('unlilar uyg') || low.includes('büyük ünlü'))) {
                    return (
                      <VowelHarmonyVisualCard
                        speakingKey={speakingKey}
                        onSpeak={(key, text) => handleSpeak(key, text, 'word')}
                      />
                    );
                  }
                  return null;
                }}
              />
              )}
            </div>
            {(lang === 'uz' || showOriginalUz || translatedLesson) && (
              <InteractiveLessonFlashcards
                lesson={viewLesson}
                speakingKey={speakingKey}
                onSpeak={(key, text) => handleSpeak(key, text, 'word')}
              />
            )}
            <div className="pt-6 border-t border-[#F1EAE2] space-y-4">
              <h3 className="text-sm font-semibold text-[#2C221E]">{t.lesson.examplesTitle}</h3>
              {viewLesson.grammarExamples.map((ex, i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#FBF8F5] border border-[#E8DFD6]/80 rounded-lg"
                >
                  <div>
                    <p className="text-base font-semibold text-[#2C221E]">{ex.tr}</p>
                    {(lang === 'uz' || showOriginalUz || translatedLesson) && (
                      <>
                        <p className="text-sm text-[#6B5E56] mt-0.5">{ex.uz}</p>
                        {ex.noteUz && <p className="text-xs text-[#727760] mt-1">{ex.noteUz}</p>}
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => handleSpeak(`g-${i}`, ex.tr, 'sentence')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#2C221E] bg-white border border-[#E8DFD6] rounded-lg hover:border-[#2C221E] shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#B85C4F]" />
                    {speakingKey === `g-${i}` ? t.lesson.speaking : t.lesson.listen}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'vocab' && (() => {
          const totalCount = viewLesson.vocabulary.length;
          const masteredCount = viewLesson.vocabulary.filter((v) => localMastered.includes(v.id)).length;
          const progressPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;
          const q = vocabSearch.trim().toLocaleLowerCase('tr-TR');
          const filteredVocab = viewLesson.vocabulary.filter((v) => {
            const isMastered = localMastered.includes(v.id);
            if (vocabFilter === 'mastered' && !isMastered) return false;
            if (vocabFilter === 'learning' && isMastered) return false;
            if (!q) return true;
            return (
              v.wordTr.toLocaleLowerCase('tr-TR').includes(q) ||
              v.meaningUz.toLowerCase().includes(q) ||
              v.pronunciationUz.toLowerCase().includes(q) ||
              v.exampleTr.toLocaleLowerCase('tr-TR').includes(q) ||
              v.exampleUz.toLowerCase().includes(q)
            );
          });

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#2C221E]">
                    {ui.vocabHeading}
                  </h2>
                  <p className="text-sm text-[#6B5E56] mt-1 tabular-nums">
                    {ui.vocabStatsSuffix(totalCount, masteredCount, progressPct)}
                  </p>
                </div>
                <div className="w-full sm:w-52">
                  <div className="h-2 bg-[#F4EEE7] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#727760] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#9A8D84] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={vocabSearch}
                    onChange={(e) => setVocabSearch(e.target.value)}
                    placeholder={ui.vocabSearchPlaceholder}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#E8DFD6] rounded-lg bg-white text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                  />
                </div>
                <div className="flex items-center gap-1 p-1 bg-[#F4EEE7] rounded-lg shrink-0">
                  {(
                    [
                      { id: 'all', label: ui.vocabFilterAll(totalCount) },
                      { id: 'learning', label: ui.vocabFilterLearning(totalCount - masteredCount) },
                      { id: 'mastered', label: ui.vocabFilterMastered(masteredCount) },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setVocabFilter(f.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                        vocabFilter === f.id
                          ? 'bg-white text-[#2C221E] shadow-sm'
                          : 'text-[#6B5E56] hover:text-[#2C221E]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredVocab.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#7D7067] border border-dashed border-[#E8DFD6] rounded-lg">
                  {ui.vocabEmpty}
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredVocab.map((v, idx) => {
                    const mastered = localMastered.includes(v.id);
                    return (
                      <div
                        key={v.id}
                        className={`p-4 rounded-2xl flex flex-col justify-between ${
                          mastered ? 'vocab-card-mastered' : 'vocab-card'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="min-w-0">
                              <p className="text-[11px] font-semibold theme-accent-icon tabular-nums mb-0.5">
                                #{idx + 1}
                              </p>
                              <p className="font-display text-lg font-semibold text-[#2C221E] leading-snug">
                                {v.wordTr}
                              </p>
                              <p className="text-[11px] text-[#7D7067]">[{v.pronunciationUz}]</p>
                            </div>
                            <button
                              onClick={() => handleSpeak(`v-${v.id}`, v.wordTr, 'word')}
                              aria-label={ui.pronunciationAria}
                              className="vocab-speaker-btn p-2 rounded-full shrink-0 cursor-pointer"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                          {lang === 'uz' || showOriginalUz || translatedLesson ? (
                            <p className="text-sm font-semibold text-[#2C221E] mb-3">{v.meaningUz}</p>
                          ) : (
                            <p className="text-xs italic text-[#8C7F76] mb-3">—</p>
                          )}
                          <div className="vocab-example text-xs text-[#6B5E56] rounded-xl p-3 mb-3.5">
                            <p className="font-semibold text-[#2C221E]">{v.exampleTr}</p>
                            {(lang === 'uz' || showOriginalUz || translatedLesson) && (
                              <p className="mt-0.5">{v.exampleUz}</p>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => handleToggleVocab(v.id)}
                          className={`w-full py-2 text-xs font-semibold rounded-full cursor-pointer ${
                            mastered ? 'vocab-action-btn-mastered' : 'vocab-action-btn'
                          }`}
                        >
                          {mastered ? ui.vocabMasteredBtn : ui.vocabMarkLearnedBtn}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}

        {tab === 'dialogue' && (() => {
          const listeningItems =
            Array.isArray(lesson.listeningQuestion.questions) &&
            lesson.listeningQuestion.questions.length > 0
              ? lesson.listeningQuestion.questions
              : [lesson.listeningQuestion];
          const answeredCount = Object.keys(listenResultMap).length;
          const correctListenCount = Object.values(listenResultMap).filter(
            (r) => r.isCorrect
          ).length;
          const listenPct =
            listeningItems.length > 0
              ? Math.round((correctListenCount / listeningItems.length) * 100)
              : 0;

          return (
            <div className="space-y-10">
              {/* Single Unified Dinleme Audio + Sequential Questions */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#2C221E]">
                      {ui.listeningHeading(listeningItems.length)}
                    </h2>
                    <p className="text-xs text-[#7D7067] mt-1">
                      {ui.listeningSub}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center p-0.5 bg-[#F4EEE7] rounded-lg border border-[#E8DFD6]">
                      {([0.85, 1.0] as const).map((spd) => (
                        <button
                          key={spd}
                          onClick={() => setPlaybackSpeed(spd)}
                          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                            playbackSpeed === spd
                              ? 'bg-white text-[#2C221E] shadow-sm'
                              : 'text-[#6B5E56] hover:text-[#2C221E]'
                          }`}
                        >
                          {spd === 0.85 ? ui.slowSpeed : ui.normalSpeed}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setShowListeningTranscript((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] transition-colors cursor-pointer"
                    >
                      {showListeningTranscript ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          {ui.hideText}
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          {ui.showText}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Single Audio Player Card */}
                <div className="p-4 sm:p-5 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#B85C4F]/10 text-[#B85C4F] flex items-center justify-center shrink-0">
                      <Headphones className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#2C221E]">
                        {ui.listeningMainAudio(viewLesson.titleUz)}
                      </p>
                      <p className="text-xs text-[#7D7067] tabular-nums">
                        {speakingKey === 'listen'
                          ? ui.listeningPlayingHint
                          : ui.listeningSingleAudioHint(listeningItems.length)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      speakingKey === 'listen'
                        ? handleStopAudio()
                        : handleSpeak('listen', lesson.listeningScriptTr, 'dialogue')
                    }
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white rounded-lg transition-colors shrink-0 cursor-pointer ${
                      speakingKey === 'listen'
                        ? 'bg-[#2C221E] hover:bg-[#3D312B]'
                        : 'bg-[#B85C4F] hover:bg-[#944237]'
                    }`}
                  >
                    {speakingKey === 'listen' ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        {ui.stopBtn}
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {ui.listeningPlayBtn}
                      </>
                    )}
                  </button>
                </div>

                {showListeningTranscript && (
                  <div className="p-4 bg-[#FBF8F5] border border-[#E8DFD6] rounded-lg mb-6 text-sm space-y-2">
                    <p className="font-medium text-[#2C221E] leading-relaxed">
                      “{lesson.listeningScriptTr}”
                    </p>
                    <p className="text-[#7D7067] leading-relaxed">
                      {viewLesson.listeningTranslationUz}
                    </p>
                  </div>
                )}

                {/* Ordered Sequential Questions */}
                <div className="space-y-4">
                  {listeningItems.map((q, qIdx) => {
                    const chosen = listenSelectedMap[qIdx];
                    const result = listenResultMap[qIdx] ?? null;
                    return (
                      <div
                        key={qIdx}
                        className="p-4 sm:p-5 border border-[#E8DFD6] rounded-xl bg-white space-y-3"
                      >
                        <p className="text-sm font-semibold text-[#2C221E]">
                          <span className="text-[#B85C4F] tabular-nums mr-1.5">
                            {ui.questionLabel(qIdx + 1)}.
                          </span>
                          {q.promptUz}
                        </p>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const isChosen = chosen === oIdx;
                            const isCorrect = result ? oIdx === result.correctIndex : false;
                            let style = 'border-[#E8DFD6] hover:border-[#2C221E] text-[#4E423B]';
                            if (result !== null) {
                              if (isCorrect) {
                                style =
                                  'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                              } else if (isChosen) {
                                style = 'border-[#B85C4F] bg-[#B85C4F]/5 text-[#944237]';
                              }
                            } else if (isChosen) {
                              style = 'border-[#2C221E] bg-[#FBF8F5] text-[#2C221E]';
                            }
                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleCheckListening(qIdx, oIdx)}
                                className={`text-left px-4 py-2.5 text-sm border rounded-lg transition-colors cursor-pointer ${style}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {result && (
                          <p
                            className={`text-xs font-semibold ${
                              result.isCorrect ? 'text-emerald-700' : 'text-[#944237]'
                            }`}
                          >
                            {result.isCorrect
                              ? ui.correctFeedback
                              : ui.incorrectFeedback}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Listening Summary Bar */}
                {answeredCount > 0 && (
                  <div className="mt-5 p-4 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-[#2C221E] tabular-nums">
                      {ui.listeningResult(correctListenCount, listeningItems.length, listenPct)}
                    </p>
                    <button
                      onClick={handleResetListening}
                      className="text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] px-3 py-1.5 rounded-lg hover:border-[#2C221E] cursor-pointer"
                    >
                      {ui.restartBtn}
                    </button>
                  </div>
                )}
              </div>

              {/* Dialogue Reference Section */}
              <div className="pt-8 border-t border-[#E8DFD6]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#2C221E]">
                      {ui.dialogueHeading(lesson.dialogue.length)}
                    </h3>
                    <p className="text-xs text-[#7D7067] mt-1">
                      {ui.dialogueSub}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handlePlayFullDialogue}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        playingFullDialogue
                          ? 'bg-[#2C221E] text-white hover:bg-[#3D312B]'
                          : 'bg-[#2C221E] text-white hover:bg-[#3D312B]'
                      }`}
                    >
                      {playingFullDialogue ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          {ui.stopBtn}
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          {ui.dialoguePlayBtn}
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setShowUzbekDialogue((p) => !p)}
                      className="text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] px-3 py-1.5 rounded-lg hover:border-[#2C221E] cursor-pointer"
                    >
                      {showUzbekDialogue ? ui.hideTranslation : ui.showTranslation}
                    </button>
                  </div>
                </div>
                <div className="space-y-3">
                  {viewLesson.dialogue.map((line, i) => {
                    const isActive = speakingKey === `d-${i}`;
                    return (
                      <div
                        key={i}
                        className={`p-4 border rounded-lg flex items-start justify-between gap-4 transition-colors ${
                          isActive
                            ? 'border-[#B85C4F] bg-[#B85C4F]/5'
                            : 'border-[#E8DFD6] bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#B85C4F] mb-1 tabular-nums">
                            {i + 1}. {line.speaker}
                          </p>
                          <p className="text-sm sm:text-base font-medium text-[#2C221E]">
                            {line.textTr}
                          </p>
                          {showUzbekDialogue && (
                            <p className="text-sm text-[#7D7067] mt-1">{line.textUz}</p>
                          )}
                        </div>
                        <button
                          onClick={() =>
                            isActive
                              ? handleStopAudio()
                              : handleSpeak(
                                  `d-${i}`,
                                  line.textTr,
                                  'dialogue',
                                  inferSpeakerGender(line.speaker)
                                )
                          }
                          aria-label={isActive ? ui.stopBtn : ui.listenBtn}
                          className={`p-2 rounded-lg shrink-0 cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-[#B85C4F] text-white'
                              : 'text-[#7D7067] hover:text-[#B85C4F] hover:bg-[#FBF8F5]'
                          }`}
                        >
                          {isActive ? (
                            <Square className="w-4 h-4 fill-current" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {tab === 'reading' && lesson.reading && (() => {
          const reading = showOriginalUz
            ? lesson.reading
            : localizeReadingTask(lesson.id, lesson.reading, lang, translatedTasks);
          const totalQ = reading.questions.length;
          const answeredCount = Object.keys(readingResultMap).length;
          const correctCount = Object.values(readingResultMap).filter((r) => r.isCorrect).length;
          const scorePct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

          return (
            <div className="space-y-8">
              {translatingTasks && !showOriginalUz && !hasStaticReadingTranslation(lesson.id, lang) && (
                <div className="text-xs text-[#6B5E56] px-3 py-2 rounded-lg bg-[#F7F2EC] border border-[#E8DFD6]">
                  {t.lesson.translatingTitle}
                </div>
              )}
              {/* Header & Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#2C221E]">
                    {ui.readingHeading(totalQ)}
                  </h2>
                  <p className="text-xs text-[#7D7067] mt-1">
                    {ui.readingSub}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center p-0.5 bg-[#F4EEE7] rounded-lg border border-[#E8DFD6]">
                    {([0.85, 1.0] as const).map((spd) => (
                      <button
                        key={spd}
                        onClick={() => setPlaybackSpeed(spd)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                          playbackSpeed === spd
                            ? 'bg-white text-[#2C221E] shadow-sm'
                            : 'text-[#6B5E56] hover:text-[#2C221E]'
                        }`}
                      >
                        {spd === 0.85 ? ui.slowSpeed : ui.normalSpeed}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowReadingTranslation((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] transition-colors cursor-pointer"
                  >
                    {showReadingTranslation ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        {ui.hideTranslation}
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        {ui.showTranslation}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Editorial Reading Card */}
              <article className="reading-passage-card rounded-2xl p-5 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#D9CFC5]/60">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#727760] mb-1 tabular-nums">
                      {lesson.levelCode} · Okuma
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold reading-passage-title">
                      {reading.titleTr}
                    </h3>
                    <p className="text-sm text-[#6B5E56] mt-0.5">{reading.titleUz}</p>
                  </div>
                  <button
                    onClick={() =>
                      speakingKey === 'reading'
                        ? handleStopAudio()
                        : handleSpeak('reading', reading.textTr, 'sentence')
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white rounded-lg transition-colors shrink-0 cursor-pointer ${
                      speakingKey === 'reading'
                        ? 'bg-[#2C221E] hover:bg-[#3D312B]'
                        : 'bg-[#B85C4F] hover:bg-[#944237]'
                    }`}
                  >
                    {speakingKey === 'reading' ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        {ui.stopBtn}
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        {ui.readingListenBtn}
                      </>
                    )}
                  </button>
                </div>

                <p className="text-base sm:text-[17px] leading-[1.85] reading-passage-body font-medium">
                  {reading.textTr}
                </p>

                {showReadingTranslation && (
                  <div className="pt-4 border-t border-[#E8DFD6]/80">
                    <p className="text-xs font-semibold text-[#7D7067] mb-1.5">
                      {ui.readingTranslationLabel}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[#6B5E56]">
                      {reading.translationUz}
                    </p>
                  </div>
                )}

                {/* Key Words Glossary Strip */}
                {reading.keyWords.length > 0 && (
                  <div className="pt-4 border-t border-[#E8DFD6]/80">
                    <p className="text-xs font-semibold text-[#2C221E] mb-2.5">
                      {ui.readingKeywordsLabel}
                    </p>
                    <div className="grid sm:grid-cols-3 gap-2.5">
                      {reading.keyWords.map((kw, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-2 bg-white border border-[#E8DFD6] rounded-lg text-xs"
                        >
                          <p className="font-semibold text-[#2C221E]">{kw.tr}</p>
                          <p className="text-[#7D7067] mt-0.5">{kw.uz}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              {/* Sequential Comprehension Questions */}
              <div className="space-y-4">
                {reading.questions.map((q, qIdx) => {
                  const chosen = readingSelectedMap[qIdx];
                  const result = readingResultMap[qIdx] ?? null;
                  return (
                    <div
                      key={qIdx}
                      className="p-4 sm:p-5 border border-[#E8DFD6] rounded-xl bg-white space-y-3"
                    >
                      <p className="text-sm font-semibold text-[#2C221E]">
                        <span className="text-[#B85C4F] tabular-nums mr-1.5">
                          {ui.questionLabel(qIdx + 1)}.
                        </span>
                        {q.promptUz}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, oIdx) => {
                          const isChosen = chosen === oIdx;
                          const isCorrect = result ? oIdx === result.correctIndex : false;
                          let style = 'border-[#E8DFD6] hover:border-[#2C221E] text-[#4E423B]';
                          if (result !== null) {
                            if (isCorrect) {
                              style =
                                'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                            } else if (isChosen) {
                              style = 'border-[#B85C4F] bg-[#B85C4F]/5 text-[#944237]';
                            }
                          } else if (isChosen) {
                            style = 'border-[#2C221E] bg-[#FBF8F5] text-[#2C221E]';
                          }
                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleCheckReading(qIdx, oIdx)}
                              className={`text-left px-4 py-2.5 text-sm border rounded-lg transition-colors cursor-pointer ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {result && (
                        <p
                          className={`text-xs font-semibold ${
                            result.isCorrect ? 'text-emerald-700' : 'text-[#944237]'
                          }`}
                        >
                          {result.isCorrect
                            ? ui.correctFeedback
                            : ui.incorrectFeedback}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Okuma Summary Bar */}
              {answeredCount > 0 && (
                <div className="p-4 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[#2C221E] tabular-nums">
                    {ui.readingResult(correctCount, totalQ, scorePct)}
                  </p>
                  <button
                    onClick={handleResetReading}
                    className="text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] px-3 py-1.5 rounded-lg hover:border-[#2C221E] cursor-pointer"
                  >
                    {ui.restartBtn}
                  </button>
                </div>
              )}
            </div>
          );
        })()}

        {tab === 'writing' && lesson.writing && (() => {
          const writing = showOriginalUz
            ? lesson.writing
            : localizeWritingTask(lesson.id, lesson.writing, lang, translatedTasks);
          const draftWords = writingDraft.trim()
            ? writingDraft.trim().split(/\s+/).filter(Boolean).length
            : 0;
          const wordPct = Math.min(100, Math.round((draftWords / Math.max(1, writing.minWords)) * 100));
          const trChars = ['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü'];

          return (
            <div className="space-y-6">
              {translatingTasks && !showOriginalUz && !hasStaticWritingTranslation(lesson.id, lang) && (
                <div className="text-xs text-[#6B5E56] px-3 py-2 rounded-lg bg-[#F7F2EC] border border-[#E8DFD6]">
                  {t.lesson.translatingTitle}
                </div>
              )}
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#727760] mb-1 tabular-nums">
                    {lesson.levelCode} · Yazma
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#2C221E]">
                    {writing.titleUz}
                  </h2>
                  <p className="text-sm text-[#6B5E56] mt-1.5 leading-relaxed max-w-3xl">
                    {writing.scenarioUz}
                  </p>
                </div>
                <div className="w-full sm:w-48 shrink-0">
                  <div className="flex items-center justify-between text-xs text-[#6B5E56] mb-1 tabular-nums">
                    <span>{ui.writingWordCount}</span>
                    <span className="font-semibold text-[#2C221E]">
                      {draftWords} / {writing.minWords} ({writing.recommendedWords})
                    </span>
                  </div>
                  <div className="h-2 bg-[#F4EEE7] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        draftWords >= writing.minWords ? 'bg-emerald-600' : 'bg-[#727760]'
                      }`}
                      style={{ width: `${wordPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Key Phrases + Checklist */}
              <div className="grid md:grid-cols-12 gap-4">
                <div className="md:col-span-7 p-4 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl space-y-2.5">
                  <p className="text-xs font-semibold text-[#2C221E]">
                    {ui.writingRecommendedPhrases}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {writing.keyPhrases.map((kp, idx) => {
                      const isUsed = writingResult?.usedPhrases.includes(kp.tr) ?? false;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleInsertIntoWriting(kp.tr)}
                          className={`text-left px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                            isUsed
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                              : 'border-[#E8DFD6] bg-white text-[#2C221E] hover:border-[#2C221E]'
                          }`}
                        >
                          <span className="font-semibold">{kp.tr}</span>
                          <span className="text-[#7D7067] ml-1.5">— {kp.uz}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="md:col-span-5 p-4 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl space-y-2">
                  <p className="text-xs font-semibold text-[#2C221E]">
                    {ui.writingRubric}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#6B5E56]">
                    {writing.checklistUz.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#727760] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Editor Card */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#6B5E56]">
                    {ui.writingTurkishChars}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {trChars.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => handleInsertIntoWriting(ch)}
                        className="w-8 h-8 text-sm font-semibold bg-white border border-[#E8DFD6] rounded-md text-[#2C221E] hover:border-[#2C221E] hover:bg-[#FBF8F5] transition-colors cursor-pointer"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  ref={writingTextareaRef}
                  rows={6}
                  value={writingDraft}
                  onChange={(e) => handleWritingDraftChange(e.target.value)}
                  placeholder={ui.writingPlaceholder}
                  className="w-full p-4 text-sm sm:text-base leading-relaxed text-[#2C221E] bg-white border border-[#D9CFC5] rounded-xl focus:outline-none focus:border-[#2C221E] resize-y"
                />
              </div>

              {writingError && (
                <p className="text-xs font-medium text-[#B85C4F]">{writingError}</p>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleCheckWriting}
                  disabled={checkingWriting}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {checkingWriting ? ui.checkingBtn : ui.checkBtn}
                </button>
                <button
                  onClick={handleShowWritingModel}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#2C221E] bg-white border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] transition-colors cursor-pointer"
                >
                  {writingModel ? (
                    <>
                      <EyeOff className="w-4 h-4" />
                      {ui.writingHideModel}
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" />
                      {ui.writingShowModel}
                    </>
                  )}
                </button>
                {writingDraft && (
                  <button
                    onClick={handleClearWriting}
                    className="px-4 py-2.5 text-sm font-medium text-[#6B5E56] hover:text-[#B85C4F] transition-colors cursor-pointer"
                  >
                    {ui.clearBtn}
                  </button>
                )}
              </div>

              {/* Instant Evaluation Card */}
              {writingResult && (
                <div className="p-5 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E8DFD6]">
                    <div>
                      <p className="text-xs font-semibold text-[#7D7067]">
                        {ui.writingEvaluationTitle}
                      </p>
                      <p className="font-display text-2xl font-semibold text-[#2C221E] tabular-nums">
                        {writingResult.score} / 100
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-[#6B5E56] tabular-nums">
                      <span>
                        {ui.writingWordsLabel}{' '}
                        <strong className={writingResult.wordCount >= writingResult.minWords ? 'text-emerald-700' : 'text-[#727760]'}>
                          {writingResult.wordCount} / {writingResult.minWords}
                        </strong>
                      </span>
                      <span>
                        {ui.writingSentencesLabel} <strong className="text-[#2C221E]">{writingResult.sentenceCount}</strong>
                      </span>
                      <span>
                        {ui.writingPhrasesLabel}{' '}
                        <strong className="text-[#2C221E]">
                          {writingResult.usedPhrases.length} / {writing.keyPhrases.length}
                        </strong>
                      </span>
                      <span>
                        {ui.writingPunctuationLabel}{' '}
                        <strong className={writingResult.hasPunctuation && writingResult.hasCapitalization ? 'text-emerald-700' : 'text-[#727760]'}>
                          {writingResult.hasPunctuation && writingResult.hasCapitalization ? ui.writingPunctuationOk : ui.writingPunctuationCheck}
                        </strong>
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#2C221E]">{ui.speakingTips}</p>
                    <ul className="space-y-1 text-sm text-[#4E423B]">
                      {writingResult.tipsUz.map((tip, idx) => (
                        <li key={idx}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Model Answer Card */}
              {writingModel && (
                <article className="p-5 sm:p-6 bg-white border border-[#727760]/40 rounded-xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F1EAE2]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#727760]">
                        {ui.writingModelTitle}
                      </p>
                      <p className="text-xs text-[#7D7067] mt-0.5">
                        {ui.writingModelSub}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setShowWritingModelUz((p) => !p)}
                        className="px-3 py-1.5 text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] cursor-pointer"
                      >
                        {showWritingModelUz ? ui.hideTranslation : ui.showTranslation}
                      </button>
                      <button
                        onClick={() =>
                          speakingKey === 'writing-model'
                            ? handleStopAudio()
                            : handleSpeak('writing-model', writingModel.modelAnswerTr, 'sentence')
                        }
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white rounded-lg cursor-pointer ${
                          speakingKey === 'writing-model'
                            ? 'bg-[#2C221E] hover:bg-[#3D312B]'
                            : 'bg-[#B85C4F] hover:bg-[#944237]'
                        }`}
                      >
                        {speakingKey === 'writing-model' ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" />
                            {ui.stopBtn}
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            {ui.writingModelListen}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="text-base leading-[1.8] text-[#2C221E] font-medium">
                    {writingModel.modelAnswerTr}
                  </p>
                  {showWritingModelUz && (
                    <p className="text-sm leading-relaxed text-[#6B5E56] pt-3 border-t border-[#F1EAE2]">
                      {showOriginalUz
                        ? writingModel.modelAnswerUz
                        : localizeWritingModelUz(
                            lesson.id,
                            writingModel.modelAnswerUz,
                            lang,
                            translatedTasks,
                          )}
                    </p>
                  )}
                </article>
              )}
            </div>
          );
        })()}

        {tab === 'speaking' && lesson.speaking && (() => {
          const speaking = showOriginalUz
            ? lesson.speaking
            : localizeSpeakingTask(lesson.id, lesson.speaking, lang, translatedTasks);
          const totalPhrases = speaking.phrases.length;
          const resultList = Object.values(speakingResults);
          const practicedCount = resultList.length;
          const avgScore =
            practicedCount > 0
              ? Math.round(resultList.reduce((acc, r) => acc + r.score, 0) / practicedCount)
              : 0;
          const roleplayGender = inferSpeakerGender(lesson.speaking.roleplaySpeaker);

          return (
            <div className="space-y-8">
              {translatingTasks && !showOriginalUz && !hasStaticSpeakingTranslation(lesson.id, lang) && (
                <div className="text-xs text-[#6B5E56] px-3 py-2 rounded-lg bg-[#F7F2EC] border border-[#E8DFD6]">
                  {t.lesson.translatingTitle}
                </div>
              )}
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#727760] mb-1 tabular-nums">
                    {lesson.levelCode} · Konuşma
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#2C221E]">
                    {speaking.titleUz}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6B5E56] mt-1 max-w-2xl">
                    {speaking.scenarioUz}
                  </p>
                </div>
                <div className="inline-flex items-center p-0.5 bg-[#F4EEE7] rounded-lg border border-[#E8DFD6] shrink-0 w-fit">
                  {([0.85, 1.0] as const).map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                        playbackSpeed === spd
                          ? 'bg-white text-[#2C221E] shadow-sm'
                          : 'text-[#6B5E56] hover:text-[#2C221E]'
                      }`}
                    >
                      {spd === 0.85 ? ui.slowSpeed : ui.normalSpeed}
                    </button>
                  ))}
                </div>
              </div>

              {speakingError && (
                <div className="px-4 py-3 bg-[#B85C4F]/5 border border-[#B85C4F]/25 rounded-lg text-xs sm:text-sm text-[#8F0A20] flex items-center justify-between gap-3">
                  <span>{speakingError}</span>
                  <button
                    onClick={() => setSpeakingError('')}
                    className="text-xs font-semibold text-[#B85C4F] hover:underline shrink-0 cursor-pointer"
                  >
                    {ui.closeLabel}
                  </button>
                </div>
              )}

              {/* Shadowing / Repeat Cards */}
              <div className="space-y-4">
                {speaking.phrases.map((phrase, idx) => {
                  const targetKey = `phrase-${idx}`;
                  const isPlaying = speakingKey === `sp-${idx}`;
                  const isRec = recordingKey === targetKey;
                  const isAnalyzing = analyzingKey === targetKey;
                  const hasRecording = Boolean(recordedAudioUrls[targetKey]);
                  const isPlayingRec = playingRecordedKey === targetKey;
                  const notice = recordingNotice[targetKey];
                  const result = speakingResults[idx];
                  const transcriptVal = speakingTranscripts[idx] ?? '';
                  return (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#B85C4F] mb-1 tabular-nums">
                            {ui.speakingPhraseLabel(idx + 1)}
                          </p>
                          <p className="font-display text-lg font-semibold text-[#2C221E] leading-snug">
                            {phrase.tr}
                          </p>
                          <p className="text-sm text-[#6B5E56] mt-0.5">{phrase.uz}</p>
                          <p className="text-xs text-[#727760] mt-1">
                            {ui.speakingTipLabel} {phrase.tipUz}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            onClick={() =>
                              isPlaying
                                ? handleStopAudio()
                                : handleSpeak(`sp-${idx}`, phrase.tr, 'sentence')
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                              isPlaying
                                ? 'bg-[#2C221E] text-white border-[#2C221E]'
                                : 'bg-white text-[#2C221E] border-[#D9CFC5] hover:border-[#2C221E]'
                            }`}
                          >
                            {isPlaying ? (
                              <>
                                <Square className="w-3.5 h-3.5 fill-current" />
                                {ui.stopBtn}
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 text-[#B85C4F]" />
                                {ui.listenBtn}
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => void handleStartRecording(targetKey, idx)}
                            disabled={isAnalyzing}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-lg transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed tabular-nums ${
                              isRec
                                ? 'bg-[#2C221E] hover:bg-[#3D312B]'
                                : 'bg-[#B85C4F] hover:bg-[#944237]'
                            }`}
                          >
                            {isAnalyzing ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                {ui.checkingBtn}
                              </>
                            ) : isRec ? (
                              <>
                                <MicOff className="w-3.5 h-3.5" />
                                {ui.speakingRecordingLabel} ({formatRecordSeconds(recordSeconds)})
                              </>
                            ) : (
                              <>
                                <Mic className="w-3.5 h-3.5" />
                                {ui.speakingRecordBtn}
                              </>
                            )}
                          </button>
                          {hasRecording && !isRec && (
                            <button
                              onClick={() => handlePlayRecorded(targetKey)}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                                isPlayingRec
                                  ? 'bg-[#C99B2E] text-white border-[#C99B2E]'
                                  : 'bg-white text-[#2C221E] border-[#D9CFC5] hover:border-[#2C221E]'
                              }`}
                            >
                              {isPlayingRec ? (
                                <>
                                  <Square className="w-3.5 h-3.5 fill-current" />
                                  {ui.stopBtn}
                                </>
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5 text-[#727760]" />
                                  {ui.speakingOwnAudioBtn}
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      {notice && (
                        <p className="text-xs text-[#727760] bg-[#C99B2E]/10 border border-[#C99B2E]/25 rounded-lg px-3 py-2">
                          {notice}
                        </p>
                      )}

                      {/* Manual / Recognized Transcript Row */}
                      <div className="flex flex-col sm:flex-row gap-2 pt-2">
                        <input
                          type="text"
                          value={transcriptVal}
                          onChange={(e) =>
                            setSpeakingTranscripts((prev) => ({
                              ...prev,
                              [idx]: e.target.value,
                            }))
                          }
                          placeholder={ui.speakingMicPlaceholder}
                          className="flex-1 px-3 py-2 text-xs sm:text-sm bg-white border border-[#E8DFD6] rounded-lg text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                        />
                        <button
                          onClick={() => handleCheckSpeaking(idx)}
                          className="px-4 py-2 text-xs font-semibold text-[#2C221E] bg-white border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] shrink-0 cursor-pointer"
                        >
                          {ui.checkBtn}
                        </button>
                      </div>

                      {/* Word-by-word Accuracy Result */}
                      {result && (
                        <div className="p-3.5 bg-white border border-[#E8DFD6] rounded-lg space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-xs font-semibold tabular-nums ${
                                result.score >= 70 ? 'text-emerald-700' : 'text-[#944237]'
                              }`}
                            >
                              {ui.speakingAccuracy(result.score, result.matchedCount, result.totalCount)}
                            </span>
                            <span className="text-xs text-[#7D7067]">{result.feedbackUz}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {result.wordResults.map((wr, wIdx) => (
                              <span
                                key={wIdx}
                                className={`px-2 py-0.5 text-xs font-medium rounded border ${
                                  wr.matched
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                    : 'bg-[#B85C4F]/5 border-[#B85C4F]/25 text-[#944237]'
                                }`}
                              >
                                {wr.word}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Speaking Summary Bar */}
              {practicedCount > 0 && (
                <div className="p-4 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[#2C221E] tabular-nums">
                    {ui.speakingSummary(practicedCount, totalPhrases, avgScore)}
                  </p>
                  <button
                    onClick={handleResetSpeaking}
                    className="text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] px-3 py-1.5 rounded-lg hover:border-[#2C221E] cursor-pointer"
                  >
                    {ui.restartBtn}
                  </button>
                </div>
              )}

              {/* Mini-Roleplay Section */}
              <div className="pt-6 border-t border-[#E8DFD6] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#2C221E]">
                      {ui.speakingRoleplayTitle}
                    </h3>
                    <p className="text-xs text-[#7D7067] mt-0.5">
                      {ui.speakingRoleplaySub}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setShowRoleplayTranslation((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] cursor-pointer"
                    >
                      {showRoleplayTranslation ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          {ui.hideTranslation}
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          {ui.showTranslation}
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setShowRoleplayReplies((p) => !p)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#2C221E] border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] cursor-pointer"
                    >
                      {showRoleplayReplies ? ui.speakingHideSamples : ui.speakingShowSamples}
                    </button>
                  </div>
                </div>

                <div className="p-5 bg-white border border-[#E8DFD6] rounded-xl space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F1EAE2]">
                    <div>
                      <p className="text-xs font-semibold text-[#B85C4F] mb-1">
                        {speaking.roleplaySpeaker}
                      </p>
                      <p className="font-display text-lg font-semibold text-[#2C221E]">
                        “{speaking.roleplayPromptTr}”
                      </p>
                      {showRoleplayTranslation && (
                        <p className="text-sm text-[#7D7067] mt-1">
                          {speaking.roleplayPromptUz}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() =>
                        speakingKey === 'roleplay-q'
                          ? handleStopAudio()
                          : handleSpeak(
                              'roleplay-q',
                              speaking.roleplayPromptTr,
                              'dialogue',
                              roleplayGender
                            )
                      }
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-lg shrink-0 cursor-pointer ${
                        speakingKey === 'roleplay-q'
                          ? 'bg-[#2C221E] hover:bg-[#3D312B]'
                          : 'bg-[#B85C4F] hover:bg-[#944237]'
                      }`}
                    >
                      {speakingKey === 'roleplay-q' ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          {ui.stopBtn}
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          {ui.speakingQuestionListen}
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={roleplayAnswer}
                      onChange={(e) => {
                        setRoleplayAnswer(e.target.value);
                        if (roleplayError) setRoleplayError('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !checkingRoleplay && roleplayAnswer.trim()) {
                          e.preventDefault();
                          void handleCheckRoleplay();
                        }
                      }}
                      placeholder={ui.speakingReplyPlaceholder}
                      className="flex-1 px-3.5 py-2.5 text-sm bg-[#FBF8F5] border border-[#E8DFD6] rounded-lg text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => void handleStartRecording('roleplay')}
                        disabled={analyzingKey === 'roleplay'}
                        className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white rounded-lg cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed tabular-nums ${
                          recordingKey === 'roleplay'
                            ? 'bg-[#2C221E] hover:bg-[#3D312B]'
                            : 'bg-[#B85C4F] hover:bg-[#944237]'
                        }`}
                      >
                        {analyzingKey === 'roleplay' ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            {ui.checkingBtn}
                          </>
                        ) : recordingKey === 'roleplay' ? (
                          <>
                            <MicOff className="w-3.5 h-3.5" />
                            {ui.speakingRecordingLabel} ({formatRecordSeconds(recordSeconds)})
                          </>
                        ) : (
                          <>
                            <Mic className="w-3.5 h-3.5" />
                            {ui.speakingReplyBtn}
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => void handleCheckRoleplay()}
                        disabled={checkingRoleplay || analyzingKey === 'roleplay'}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#2C221E] bg-white border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {checkingRoleplay ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            {ui.checkingBtn}
                          </>
                        ) : (
                          ui.checkBtn
                        )}
                      </button>
                    </div>
                  </div>

                  {roleplayError && (
                    <p className="text-xs text-[#8F0A20] bg-[#B85C4F]/5 border border-[#B85C4F]/25 rounded-lg px-3 py-2">
                      {roleplayError}
                    </p>
                  )}

                  {(recordedAudioUrls.roleplay || recordingNotice.roleplay) && (
                    <div className="flex flex-wrap items-center gap-3">
                      {recordedAudioUrls.roleplay && recordingKey !== 'roleplay' && (
                        <button
                          onClick={() => handlePlayRecorded('roleplay')}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            playingRecordedKey === 'roleplay'
                              ? 'bg-[#C99B2E] text-white border-[#C99B2E]'
                              : 'bg-white text-[#2C221E] border-[#D9CFC5] hover:border-[#2C221E]'
                          }`}
                        >
                          {playingRecordedKey === 'roleplay' ? (
                            <>
                              <Square className="w-3.5 h-3.5 fill-current" />
                              {ui.stopBtn}
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 text-[#727760]" />
                              {ui.speakingOwnAudioBtn}
                            </>
                          )}
                        </button>
                      )}
                      {recordingNotice.roleplay && (
                        <p className="text-xs text-[#727760] bg-[#C99B2E]/10 border border-[#C99B2E]/25 rounded-lg px-3 py-1.5">
                          {recordingNotice.roleplay}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Mini-muloqot evaluation & recommendation card */}
                  {roleplayResult && (
                    <div className="p-4 bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E8DFD6]">
                        <div className="flex items-center gap-2">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              roleplayResult.score >= 65
                                ? 'text-emerald-600'
                                : 'text-[#727760]'
                            }`}
                          />
                          <span className="text-sm font-semibold text-[#2C221E]">
                            {roleplayResult.levelLabelUz}
                          </span>
                        </div>
                        <span
                          className={`text-xs font-bold tabular-nums px-2.5 py-1 rounded-md border ${
                            roleplayResult.score >= 85
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : roleplayResult.score >= 65
                                ? 'bg-[#C99B2E]/10 text-[#727760] border-[#C99B2E]/30'
                                : 'bg-[#B85C4F]/5 text-[#944237] border-[#B85C4F]/25'
                          }`}
                        >
                          {ui.speakingScoreLabel(roleplayResult.score)}
                        </span>
                      </div>

                      <p className="text-sm text-[#2C221E] leading-relaxed">
                        {roleplayResult.feedbackUz}
                      </p>

                      {roleplayResult.matchedKeywords.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-medium text-[#7D7067] mr-1">
                            {ui.speakingMatchedWords}
                          </span>
                          {roleplayResult.matchedKeywords.map((kw, kwIdx) => (
                            <span
                              key={kwIdx}
                              className="px-2 py-0.5 text-xs font-medium rounded bg-emerald-50 border border-emerald-200 text-emerald-800"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      )}

                      {roleplayResult.tipsUz.length > 0 && (
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#727760]">
                            {ui.speakingTips}
                          </p>
                          <ul className="space-y-1 text-xs sm:text-sm text-[#6B5E56] list-disc pl-5">
                            {roleplayResult.tipsUz.map((tip, tIdx) => (
                              <li key={tIdx}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="p-3 bg-white border border-[#E8DFD6] rounded-lg flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#727760] mb-0.5">
                            {ui.speakingSuggestedReply}
                          </p>
                          <p className="text-sm font-medium text-[#2C221E]">
                            {roleplayResult.bestSampleTr}
                          </p>
                          <p className="text-xs text-[#7D7067] mt-0.5">
                            {roleplayResult.bestSampleUz}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            speakingKey === 'roleplay-best'
                              ? handleStopAudio()
                              : handleSpeak('roleplay-best', roleplayResult.bestSampleTr, 'dialogue')
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border shrink-0 cursor-pointer ${
                            speakingKey === 'roleplay-best'
                              ? 'bg-[#2C221E] text-white border-[#2C221E]'
                              : 'bg-white text-[#2C221E] border-[#D9CFC5] hover:border-[#2C221E]'
                          }`}
                        >
                          {speakingKey === 'roleplay-best' ? (
                            <>
                              <Square className="w-3.5 h-3.5 fill-current" />
                              {ui.stopBtn}
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5 text-[#B85C4F]" />
                              {ui.listenBtn}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {showRoleplayReplies && (
                    <div className="pt-3 border-t border-[#F1EAE2] space-y-2.5">
                      <p className="text-xs font-semibold text-[#727760]">
                        {ui.speakingSampleReplies}
                      </p>
                      {speaking.suggestedReplies.map((rep, rIdx) => (
                        <div
                          key={rIdx}
                          className="p-3 bg-[#FBF8F5] border border-[#E8DFD6] rounded-lg flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#2C221E]">{rep.tr}</p>
                            <p className="text-xs text-[#7D7067] mt-0.5">{rep.uz}</p>
                          </div>
                          <button
                            onClick={() =>
                              handleSpeak(`rep-${rIdx}`, rep.tr, 'dialogue')
                            }
                            aria-label={ui.sampleAria}
                            className="p-2 text-[#B85C4F] hover:bg-[#B85C4F]/10 rounded-lg shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {tab === 'exercises' && (
          <div className="space-y-6">
            {/* Two-part exercise header and switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8DFD6]">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#2C221E]">
                  {ui.exercisesTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#7D7067] mt-1">
                  {ui.exercisesSub}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4EEE7] rounded-lg border border-[#E8DFD6] w-fit shrink-0">
                <button
                  onClick={() => {
                    setExercisePart('grammar');
                    if (grammarQuizQuestions.length === 0 && !grammarQuizLoading) {
                      void loadGrammarQuiz(grammarQuizSeed);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    exercisePart === 'grammar'
                      ? 'bg-white text-[#2C221E] shadow-sm'
                      : 'text-[#6B5E56] hover:text-[#2C221E]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {ui.exercisesGrammarTab(grammarQuizQuestions.length || 24)}
                </button>
                <button
                  onClick={handleOpenVocabExercises}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    exercisePart === 'vocab'
                      ? 'bg-white text-[#2C221E] shadow-sm'
                      : 'text-[#6B5E56] hover:text-[#2C221E]'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {ui.exercisesVocabTab(vocabQuizQuestions.length || Math.min(24, lesson.vocabulary.length))}
                </button>
              </div>
            </div>

            {exercisePart === 'grammar' && (() => {
              const answeredCount = grammarQuizQuestions.filter((q) => {
                const raw = grammarQuizAnswers[q.id] ?? '';
                if (q.type === 'matching' && q.matchLeft) {
                  return isMatchingComplete(raw, q.matchLeft.length);
                }
                return raw.trim().length > 0;
              }).length;
              const unansweredCount = Math.max(0, grammarQuizQuestions.length - answeredCount);
              const progressPct =
                grammarQuizQuestions.length > 0
                  ? Math.round((answeredCount / grammarQuizQuestions.length) * 100)
                  : 0;
              return (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#2C221E]">
                        {ui.exercisesGrammarPartTitle}
                      </h3>
                      <p className="text-xs text-[#7D7067] mt-0.5 tabular-nums">
                        {ui.exercisesGrammarPartSub(viewLesson.grammarTitleUz, grammarQuizQuestions.length || 24)}
                      </p>
                    </div>
                    <button
                      onClick={() => void loadGrammarQuiz(grammarQuizSeed + 1)}
                      disabled={grammarQuizLoading}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2C221E] bg-white border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <RotateCw className={`w-3.5 h-3.5 ${grammarQuizLoading ? 'animate-spin' : ''}`} />
                      {ui.newQuestionsBtn}
                    </button>
                  </div>

                  {grammarQuizQuestions.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-[#7D7067] tabular-nums">
                        <span>{ui.exercisesAnsweredProgress(answeredCount, grammarQuizQuestions.length)}</span>
                        <span>{progressPct}%</span>
                      </div>
                      <div className="h-1.5 bg-[#F4EEE7] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#2C221E] transition-all duration-200"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {grammarQuizLoading || (lang !== 'uz' && !showOriginalUz && !translatedLesson && translating) ? (
                    <div className="py-12 text-center text-sm text-[#7D7067] border border-dashed border-[#E8DFD6] rounded-xl">
                      {ui.exercisesGrammarLoading}
                    </div>
                  ) : lang !== 'uz' && !showOriginalUz && !translatedLesson && translateError ? (
                    <div className="py-10 px-5 text-center rounded-xl border border-[#E2D6CA] bg-[#FBF8F5] space-y-3">
                      <p className="text-sm font-medium text-[#944237]">{translateError}</p>
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setTranslateRetryKey((k) => k + 1)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2C221E] text-white text-xs font-semibold cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>{t.lesson.retryTranslateBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowOriginalUz(true)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#DED4C8] text-[#2C221E] text-xs font-semibold cursor-pointer"
                        >
                          <span>{t.lesson.showOriginalBtn}</span>
                        </button>
                      </div>
                    </div>
                  ) : grammarQuizQuestions.length === 0 ? (
                    <div className="py-12 text-center text-sm text-[#7D7067] border border-dashed border-[#E8DFD6] rounded-xl space-y-3">
                      <p>{grammarQuizError || ui.exercisesGrammarEmpty}</p>
                      <button
                        onClick={() => void loadGrammarQuiz(grammarQuizSeed)}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#2C221E] rounded-lg cursor-pointer"
                      >
                        {ui.loadExercisesBtn}
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-4">
                        {grammarQuizQuestions.map((gq, idx) => {
                          const fb = grammarQuizResult?.feedback.find((f) => f.questionId === gq.id);
                          const isRight = Boolean(fb?.isCorrect);
                          const selected = grammarQuizAnswers[gq.id] || '';
                          const isOriginal = gq.kind === 'original_mc' || gq.kind === 'original_fill';
                          const kindLabel =
                            gq.kind === 'original_mc' || gq.kind === 'original_fill'
                              ? ui.kindOriginal
                              : gq.kind === 'sentence_build'
                                ? ui.kindSentenceBuild
                                : gq.kind === 'matching'
                                  ? ui.kindMatching
                                  : gq.kind === 'fill_grammar_type'
                                    ? ui.kindFillType
                                    : gq.kind === 'fill_grammar'
                                      ? ui.kindFillGrammar
                                      : gq.kind === 'tr_match'
                                        ? ui.kindTrMatch
                                        : gq.kind === 'uz_match'
                                          ? ui.kindUzMatch
                                          : ui.kindWordOrder;
                          return (
                            <div
                              key={gq.id}
                              className="p-5 border border-[#E8DFD6] rounded-xl bg-white space-y-3"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[#B85C4F] mb-1 tabular-nums">
                                    {ui.questionLabel(idx + 1)} · {kindLabel}
                                  </p>
                                  <p className="text-sm font-semibold text-[#2C221E]">
                                    {gq.promptUz}
                                  </p>
                                  {gq.hintUz && (
                                    <p className="text-xs text-[#727760] mt-1">{gq.hintUz}</p>
                                  )}
                                </div>
                                {gq.audioTextTr && (
                                  <button
                                    onClick={() => handleSpeak(`gq-${gq.id}`, gq.audioTextTr!, 'sentence')}
                                    aria-label={ui.sentenceAria}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#2C221E] bg-[#FBF8F5] border border-[#E8DFD6] rounded-lg hover:border-[#2C221E] shrink-0 cursor-pointer"
                                  >
                                    <Volume2 className="w-3.5 h-3.5 text-[#B85C4F]" />
                                    {speakingKey === `gq-${gq.id}` ? ui.readingAloudLabel : ui.listenBtn}
                                  </button>
                                )}
                              </div>

                              {gq.sentenceTr && (
                                <p className="text-sm sm:text-base font-medium text-[#2C221E] bg-[#FBF8F5] px-3.5 py-2.5 rounded-lg border border-[#E8DFD6]/80">
                                  {gq.sentenceTr}
                                </p>
                              )}

                              {gq.type === 'sentence_build' && gq.shuffledWords ? (
                                <SentenceBuilderWidget
                                  key={`${gq.id}-${grammarQuizSeed}`}
                                  shuffledWords={gq.shuffledWords}
                                  value={selected}
                                  checked={Boolean(fb)}
                                  isRight={isRight}
                                  correctAnswer={fb?.correctAnswer}
                                  onSpeakCorrect={(text) => handleSpeak(`gq-ans-${gq.id}`, text, 'sentence')}
                                  onChange={(nextSentence) => {
                                    setGrammarQuizAnswers((prev) => ({ ...prev, [gq.id]: nextSentence }));
                                    setGrammarQuizResult(null);
                                  }}
                                />
                              ) : gq.type === 'matching' && gq.matchLeft && gq.matchRight ? (
                                <MatchingWidget
                                  key={`${gq.id}-${grammarQuizSeed}`}
                                  leftItems={gq.matchLeft}
                                  rightItems={gq.matchRight}
                                  value={selected}
                                  pairFeedback={fb?.pairFeedback}
                                  onSpeak={(text) => handleSpeak(`gq-m-${gq.id}-${text.slice(0, 8)}`, text, 'sentence')}
                                  onChange={(jsonMap) => {
                                    setGrammarQuizAnswers((prev) => ({ ...prev, [gq.id]: jsonMap }));
                                    setGrammarQuizResult(null);
                                  }}
                                />
                              ) : gq.type === 'multiple_choice' && gq.options ? (
                                <div className="grid sm:grid-cols-2 gap-2.5">
                                  {gq.options.map((opt) => {
                                    const isChosen = isSameAnswer(selected, opt);
                                    const isCorrectOpt = fb ? isSameAnswer(opt, fb.correctAnswer) : false;
                                    let style = 'border-[#E8DFD6] hover:border-[#2C221E] text-[#4E423B]';
                                    let badge: string | null = null;
                                    let badgeStyle = '';
                                    if (fb) {
                                      if (isChosen && isCorrectOpt) {
                                        style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                                        badge = ui.badgeYourCorrect;
                                        badgeStyle = 'text-emerald-700';
                                      } else if (isChosen && !isCorrectOpt) {
                                        style = 'border-[#B85C4F] bg-[#B85C4F]/5 text-[#944237] font-medium';
                                        badge = ui.badgeYourWrong;
                                        badgeStyle = 'text-[#944237]';
                                      } else if (!isChosen && isCorrectOpt) {
                                        style = 'border-dashed border-emerald-500 bg-emerald-50/40 text-emerald-900 font-medium';
                                        badge = ui.badgeCorrectAnswer;
                                        badgeStyle = 'text-emerald-700';
                                      }
                                    } else if (isChosen) {
                                      style = 'border-[#2C221E] bg-[#2C221E] text-white';
                                    }
                                    return (
                                      <button
                                        key={opt}
                                        type="button"
                                        onClick={() => {
                                          setGrammarQuizAnswers((prev) => ({ ...prev, [gq.id]: opt }));
                                          setGrammarQuizResult(null);
                                          if (isOriginal) {
                                            setExerciseAnswers((prev) => ({ ...prev, [gq.id]: opt }));
                                          }
                                        }}
                                        className={`text-left px-4 py-2.5 text-sm border rounded-lg transition-colors cursor-pointer flex items-center justify-between gap-2 ${style}`}
                                      >
                                        <span>{opt}</span>
                                        {badge && (
                                          <span className={`text-[11px] font-semibold whitespace-nowrap shrink-0 ${badgeStyle}`}>
                                            {badge}
                                          </span>
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              ) : (
                                <div className="space-y-1.5">
                                  <input
                                    type="text"
                                    value={selected}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setGrammarQuizAnswers((prev) => ({ ...prev, [gq.id]: val }));
                                      setGrammarQuizResult(null);
                                      if (isOriginal) {
                                        setExerciseAnswers((prev) => ({ ...prev, [gq.id]: val }));
                                      }
                                    }}
                                    placeholder={ui.exercisesGrammarPlaceholder}
                                    className="w-full sm:w-80 px-3.5 py-2 text-sm border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
                                  />
                                  <TurkishCharStrip
                                    onInsert={(ch) => {
                                      setGrammarQuizAnswers((prev) => ({
                                        ...prev,
                                        [gq.id]: (prev[gq.id] || '') + ch,
                                      }));
                                      if (isOriginal) {
                                        setExerciseAnswers((ep) => ({
                                          ...ep,
                                          [gq.id]: (ep[gq.id] || '') + ch,
                                        }));
                                      }
                                      setGrammarQuizResult(null);
                                    }}
                                  />
                                </div>
                              )}

                              {fb && gq.type !== 'matching' && (() => {
                                const isUnanswered = selected.trim().length === 0;
                                if (isRight) {
                                  return (
                                    <p className="text-xs font-medium text-emerald-700">
                                      {ui.correctShort} {fb.explanationUz}
                                    </p>
                                  );
                                }
                                if (isUnanswered) {
                                  return (
                                    <p className="text-xs font-medium text-[#727760]">
                                      {formatFeedbackLine(
                                        ui.unansweredCorrectPrefix,
                                        fb.correctAnswer,
                                        fb.explanationUz,
                                      )}
                                    </p>
                                  );
                                }
                                return (
                                  <p className="text-xs font-medium text-[#944237]">
                                    {formatFeedbackLine(
                                      ui.wrongPrefix(selected.trim()),
                                      fb.correctAnswer,
                                      fb.explanationUz,
                                    )}
                                  </p>
                                );
                              })()}
                              {fb && gq.type === 'matching' && (
                                <p
                                  className={`text-xs font-medium ${
                                    isRight
                                      ? 'text-emerald-700'
                                      : selected.trim().length === 0
                                        ? 'text-[#727760]'
                                        : 'text-[#944237]'
                                  }`}
                                >
                                  {selected.trim().length === 0
                                    ? `${ui.unansweredShort} ${fb.explanationUz}`
                                    : fb.explanationUz}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {grammarQuizError && (
                        <p className="text-xs font-medium text-[#B85C4F]">{grammarQuizError}</p>
                      )}

                      {unansweredCount > 0 && !grammarQuizResult && (
                        <p className="text-xs font-medium text-[#727760] bg-[#C99B2E]/10 border border-[#C99B2E]/30 rounded-lg px-3.5 py-2 tabular-nums">
                          {ui.unansweredWarning(unansweredCount)}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex flex-wrap items-center gap-4">
                          <button
                            onClick={() => void handleCheckGrammarQuiz()}
                            disabled={checkingGrammarQuiz}
                            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] transition-colors disabled:opacity-60 cursor-pointer"
                          >
                            {checkingGrammarQuiz ? ui.checkingBtn : ui.checkAnswersBtn}
                          </button>
                          {grammarQuizResult && (
                            <p className="text-sm font-semibold text-[#2C221E] tabular-nums">
                              {ui.exercisesGrammarResult(grammarQuizResult.score, grammarQuizResult.correctCount, grammarQuizResult.totalCount)}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={handleOpenVocabExercises}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#727760] hover:underline cursor-pointer"
                        >
                          {ui.exercisesGoToVocab}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })()}

            {exercisePart === 'vocab' && (() => {
              const vAnsweredCount = vocabQuizQuestions.filter((q) => {
                const raw = vocabQuizAnswers[q.id] ?? '';
                if (q.kind === 'matching' && q.matchLeft) {
                  return isMatchingComplete(raw, q.matchLeft.length);
                }
                return raw.trim().length > 0;
              }).length;
              const vUnansweredCount = Math.max(0, vocabQuizQuestions.length - vAnsweredCount);
              const vProgressPct =
                vocabQuizQuestions.length > 0
                  ? Math.round((vAnsweredCount / vocabQuizQuestions.length) * 100)
                  : 0;
              return (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#2C221E]">
                      {ui.exercisesVocabPartTitle}
                    </h3>
                    <p className="text-xs text-[#7D7067] mt-0.5 tabular-nums">
                      {ui.exercisesVocabPartSub(lesson.vocabulary.length, vocabQuizQuestions.length || Math.min(24, lesson.vocabulary.length))}
                    </p>
                  </div>
                  <button
                    onClick={() => void loadVocabQuiz(vocabQuizSeed + 1)}
                    disabled={vocabQuizLoading}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2C221E] bg-white border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <RotateCw className={`w-3.5 h-3.5 ${vocabQuizLoading ? 'animate-spin' : ''}`} />
                    {ui.newQuestionsBtn}
                  </button>
                </div>

                {vocabQuizQuestions.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#7D7067] tabular-nums">
                      <span>{ui.exercisesAnsweredProgress(vAnsweredCount, vocabQuizQuestions.length)}</span>
                      <span>{vProgressPct}%</span>
                    </div>
                    <div className="h-1.5 bg-[#F4EEE7] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#B85C4F] transition-all duration-200"
                        style={{ width: `${vProgressPct}%` }}
                      />
                    </div>
                  </div>
                )}

                {vocabQuizLoading || (lang !== 'uz' && !showOriginalUz && !translatedLesson && translating) ? (
                  <div className="py-12 text-center text-sm text-[#7D7067] border border-dashed border-[#E8DFD6] rounded-xl">
                    {ui.exercisesVocabLoading}
                  </div>
                ) : lang !== 'uz' && !showOriginalUz && !translatedLesson && translateError ? (
                  <div className="py-10 px-5 text-center rounded-xl border border-[#E2D6CA] bg-[#FBF8F5] space-y-3">
                    <p className="text-sm font-medium text-[#944237]">{translateError}</p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setTranslateRetryKey((k) => k + 1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2C221E] text-white text-xs font-semibold cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{t.lesson.retryTranslateBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowOriginalUz(true)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#DED4C8] text-[#2C221E] text-xs font-semibold cursor-pointer"
                      >
                        <span>{t.lesson.showOriginalBtn}</span>
                      </button>
                    </div>
                  </div>
                ) : vocabQuizQuestions.length === 0 ? (
                  <div className="py-12 text-center text-sm text-[#7D7067] border border-dashed border-[#E8DFD6] rounded-xl">
                    {vocabQuizError || ui.exercisesVocabEmpty}
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {vocabQuizQuestions.map((vq, idx) => {
                        const fb = vocabQuizResult?.feedback.find((f) => f.questionId === vq.id);
                        const isRight = Boolean(fb?.isCorrect);
                        const selected = vocabQuizAnswers[vq.id] || '';
                        return (
                          <div
                            key={vq.id}
                            className="p-5 border border-[#E8DFD6] rounded-xl bg-white space-y-3"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[#727760] mb-1 tabular-nums">
                                  {ui.questionLabel(idx + 1)} ·{' '}
                                  {vq.kind === 'matching'
                                    ? ui.vqKindMatching
                                    : vq.kind === 'typing_tr'
                                      ? ui.vqKindTypingTr
                                      : vq.kind === 'tr_to_uz'
                                        ? ui.vqKindTrToUz
                                        : vq.kind === 'uz_to_tr'
                                          ? ui.vqKindUzToTr
                                          : ui.vqKindContext}
                                </p>
                                <p className="text-sm font-semibold text-[#2C221E]">
                                  {vq.promptUz}
                                </p>
                                {vq.hintUz && (
                                  <p className="text-xs text-[#7D7067] mt-1">{vq.hintUz}</p>
                                )}
                              </div>
                              {vq.audioTextTr && (
                                <button
                                  onClick={() => handleSpeak(`vq-${vq.id}`, vq.audioTextTr!, 'word')}
                                  aria-label={ui.wordAria}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#2C221E] bg-[#FBF8F5] border border-[#E8DFD6] rounded-lg hover:border-[#2C221E] shrink-0 cursor-pointer"
                                >
                                  <Volume2 className="w-3.5 h-3.5 text-[#B85C4F]" />
                                  {speakingKey === `vq-${vq.id}` ? ui.readingAloudLabel : ui.listenBtn}
                                </button>
                              )}
                            </div>

                            {vq.wordTr && (
                              <p className="font-display text-lg font-semibold text-[#2C221E] bg-[#FBF8F5] px-3.5 py-2 rounded-lg border border-[#E8DFD6]/80 w-fit">
                                {vq.wordTr}
                              </p>
                            )}

                            {vq.sentenceTr && (
                              <p className="text-sm sm:text-base font-medium text-[#2C221E] bg-[#FBF8F5] px-3.5 py-2.5 rounded-lg border border-[#E8DFD6]/80">
                                {vq.sentenceTr}
                              </p>
                            )}

                            {vq.kind === 'matching' && vq.matchLeft && vq.matchRight ? (
                              <MatchingWidget
                                key={`${vq.id}-${vocabQuizSeed}`}
                                leftItems={vq.matchLeft}
                                rightItems={vq.matchRight}
                                value={selected}
                                pairFeedback={fb?.pairFeedback}
                                onSpeak={(text) => handleSpeak(`vq-m-${vq.id}-${text.slice(0, 8)}`, text, 'word')}
                                onChange={(jsonMap) => {
                                  setVocabQuizAnswers((prev) => ({ ...prev, [vq.id]: jsonMap }));
                                  setVocabQuizResult(null);
                                }}
                              />
                            ) : vq.kind === 'typing_tr' ? (
                              <div className="space-y-1.5">
                                <input
                                  type="text"
                                  value={selected}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setVocabQuizAnswers((prev) => ({ ...prev, [vq.id]: val }));
                                    setVocabQuizResult(null);
                                  }}
                                  placeholder={ui.exercisesVocabPlaceholder}
                                  className="w-full sm:w-80 px-3.5 py-2 text-sm border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
                                />
                                <TurkishCharStrip
                                  onInsert={(ch) => {
                                    setVocabQuizAnswers((prev) => ({
                                      ...prev,
                                      [vq.id]: (prev[vq.id] || '') + ch,
                                    }));
                                    setVocabQuizResult(null);
                                  }}
                                />
                              </div>
                            ) : (
                              <div className="grid sm:grid-cols-2 gap-2.5">
                                {vq.options.map((opt) => {
                                  const isChosen = isSameAnswer(selected, opt);
                                  const isCorrectOpt = fb ? isSameAnswer(opt, fb.correctAnswer) : false;
                                  let style = 'border-[#E8DFD6] hover:border-[#2C221E] text-[#4E423B]';
                                  let badge: string | null = null;
                                  let badgeStyle = '';
                                  if (fb) {
                                    if (isChosen && isCorrectOpt) {
                                      style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                                      badge = ui.badgeYourCorrect;
                                      badgeStyle = 'text-emerald-700';
                                    } else if (isChosen && !isCorrectOpt) {
                                      style = 'border-[#B85C4F] bg-[#B85C4F]/5 text-[#944237] font-medium';
                                      badge = ui.badgeYourWrong;
                                      badgeStyle = 'text-[#944237]';
                                    } else if (!isChosen && isCorrectOpt) {
                                      style = 'border-dashed border-emerald-500 bg-emerald-50/40 text-emerald-900 font-medium';
                                      badge = ui.badgeCorrectAnswer;
                                      badgeStyle = 'text-emerald-700';
                                    }
                                  } else if (isChosen) {
                                    style = 'border-[#2C221E] bg-[#2C221E] text-white';
                                  }
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => {
                                        setVocabQuizAnswers((prev) => ({ ...prev, [vq.id]: opt }));
                                        setVocabQuizResult(null);
                                      }}
                                      className={`text-left px-4 py-2.5 text-sm border rounded-lg transition-colors cursor-pointer flex items-center justify-between gap-2 ${style}`}
                                    >
                                      <span>{opt}</span>
                                      {badge && (
                                        <span className={`text-[11px] font-semibold whitespace-nowrap shrink-0 ${badgeStyle}`}>
                                          {badge}
                                        </span>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {fb && vq.kind !== 'matching' && (() => {
                              const isUnanswered = selected.trim().length === 0;
                              if (isRight) {
                                return (
                                  <p className="text-xs font-medium text-emerald-700">
                                    {ui.correctShort} {fb.explanationUz}
                                  </p>
                                );
                              }
                              if (isUnanswered) {
                                return (
                                  <p className="text-xs font-medium text-[#727760]">
                                    {formatFeedbackLine(
                                      ui.unansweredCorrectPrefix,
                                      fb.correctAnswer,
                                      fb.explanationUz,
                                    )}
                                  </p>
                                );
                              }
                              return (
                                <p className="text-xs font-medium text-[#944237]">
                                  {formatFeedbackLine(
                                    ui.wrongPrefix(selected.trim()),
                                    fb.correctAnswer,
                                    fb.explanationUz,
                                  )}
                                </p>
                              );
                            })()}
                            {fb && vq.kind === 'matching' && (
                              <p
                                className={`text-xs font-medium ${
                                  isRight
                                    ? 'text-emerald-700'
                                    : selected.trim().length === 0
                                      ? 'text-[#727760]'
                                      : 'text-[#944237]'
                                }`}
                              >
                                {selected.trim().length === 0
                                  ? `${ui.unansweredShort} ${fb.explanationUz}`
                                  : fb.explanationUz}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {vocabQuizError && (
                      <p className="text-xs font-medium text-[#B85C4F]">{vocabQuizError}</p>
                    )}

                    {vUnansweredCount > 0 && !vocabQuizResult && (
                      <p className="text-xs font-medium text-[#727760] bg-[#C99B2E]/10 border border-[#C99B2E]/30 rounded-lg px-3.5 py-2 tabular-nums">
                        {ui.unansweredWarning(vUnansweredCount)}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          onClick={handleCheckVocabQuiz}
                          disabled={checkingVocabQuiz}
                          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          {checkingVocabQuiz ? ui.checkingBtn : ui.checkAnswersBtn}
                        </button>
                        {vocabQuizResult && (
                          <p className="text-sm font-semibold text-[#2C221E] tabular-nums">
                            {ui.exercisesVocabResult(vocabQuizResult.score, vocabQuizResult.correctCount, vocabQuizResult.totalCount)}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => setExercisePart('grammar')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C221E] hover:underline cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        {ui.exercisesBackToGrammar}
                      </button>
                    </div>
                  </>
                )}
              </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* Footer Navigation & Complete Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {prevLessonId && (
            <button
              onClick={() => onOpenLesson(prevLessonId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#2C221E] bg-white border border-[#E8DFD6] rounded-lg hover:border-[#2C221E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.lesson.prevLesson}
            </button>
          )}
          {nextLessonId && (
            <button
              onClick={() => onOpenLesson(nextLessonId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#2C221E] bg-white border border-[#E8DFD6] rounded-lg hover:border-[#2C221E] transition-colors cursor-pointer"
            >
              {t.lesson.nextLesson}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          onClick={handleCompleteLesson}
          disabled={completing}
          className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg transition-colors w-full sm:w-auto cursor-pointer ${
            localDone
              ? 'bg-[#727760] text-white hover:bg-[#825e0d]'
              : 'bg-[#B85C4F] text-white hover:bg-[#944237]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {completing
            ? '...'
            : localDone
              ? t.lesson.completedLabel
              : `${t.lesson.markComplete} (+40 XP)`}
        </button>
      </div>
    </div>
  );
}
