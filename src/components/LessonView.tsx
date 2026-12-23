import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  MessageSquare,
  Mic,
  MicOff,
  PenLine,
  Play,
  RotateCw,
  Search,
  Square,
  Volume2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { apiRequest } from '../lib/api';
import {
  inferSpeakerGender,
  speakTurkishText,
  stopActiveAudio,
  type TurkishVoiceGender,
} from '../lib/audio';
import { LEVEL_IMAGES } from '../lib/images';
import { GrammarExplanationView } from './GrammarExplanationView';
import type {
  ExerciseCheckResult,
  Lesson,
  ListeningCheckResult,
  ReadingCheckResult,
  SpeakingCheckResult,
  UserProfile,
  VocabQuizCheckResult,
  VocabQuizQuestion,
  VocabQuizResponse,
  WritingCheckResult,
  WritingModelAnswer,
} from '../types/academy';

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
  onOpenTutorWithLesson: (lesson: Lesson) => void;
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
  onOpenTutorWithLesson,
  onProgressUpdated,
}: LessonViewProps) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<LessonTab>('grammar');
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
  const writingTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [recordingKey, setRecordingKey] = useState<string | null>(null);
  const [speakingTranscripts, setSpeakingTranscripts] = useState<Record<number, string>>({});
  const [speakingResults, setSpeakingResults] = useState<Record<number, SpeakingCheckResult>>({});
  const [speakingError, setSpeakingError] = useState('');
  const [showRoleplayTranslation, setShowRoleplayTranslation] = useState(false);
  const [showRoleplayReplies, setShowRoleplayReplies] = useState(false);
  const [roleplayAnswer, setRoleplayAnswer] = useState('');
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const [exercisePart, setExercisePart] = useState<'grammar' | 'vocab'>('grammar');
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({});
  const [exerciseResult, setExerciseResult] = useState<ExerciseCheckResult | null>(null);
  const [checkingExercises, setCheckingExercises] = useState(false);
  const [exerciseError, setExerciseError] = useState('');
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
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore abort errors
      }
      recognitionRef.current = null;
    }
    setRecordingKey(null);
    setSpeakingTranscripts({});
    setSpeakingResults({});
    setSpeakingError('');
    setShowRoleplayTranslation(false);
    setShowRoleplayReplies(false);
    setRoleplayAnswer('');
    setExercisePart('grammar');
    setExerciseAnswers({});
    setExerciseResult(null);
    setExerciseError('');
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

    apiRequest<{ lesson: Lesson }>(`/api/lessons/${encodeURIComponent(lessonId)}`)
      .then((res) => {
        if (!cancelled) setLesson(res.lesson);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Darsni yuklab boʻlmadi.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      dialogueAbortRef.current = true;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore abort errors
        }
        recognitionRef.current = null;
      }
      stopActiveAudio();
    };
  }, [lessonId]);

  const handleStopAudio = () => {
    dialogueAbortRef.current = true;
    stopActiveAudio();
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
        err instanceof Error ? err.message : 'Turkcha audioni ijro etib boʻlmadi.'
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
          await new Promise((r) => setTimeout(r, 180));
        }
      }
    } catch (err) {
      if (!dialogueAbortRef.current) {
        setAudioError(
          err instanceof Error ? err.message : 'Dialogni ijro etib boʻlmadi.'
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
      onProgressUpdated(err instanceof Error ? err.message : 'Xatolik');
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
      setWritingError('Avval turk tilida javob yozing.');
      return;
    }
    setCheckingWriting(true);
    setWritingError('');
    try {
      const res = await apiRequest<WritingCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/writing/check`,
        {
          method: 'POST',
          body: { text: writingDraft },
        }
      );
      setWritingResult(res);
      setWritingModel({
        modelAnswerTr: res.modelAnswerTr,
        modelAnswerUz: res.modelAnswerUz,
      });
    } catch (err) {
      setWritingError(
        err instanceof Error ? err.message : 'Yozma javobni tekshirib boʻlmadi.'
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
        `/api/lessons/${encodeURIComponent(lesson.id)}/writing/model`
      );
      setWritingModel(res);
    } catch (err) {
      setWritingError(
        err instanceof Error ? err.message : 'Namuna javobni yuklab boʻlmadi.'
      );
    }
  };

  const handleClearWriting = () => {
    handleWritingDraftChange('');
    setWritingResult(null);
    setWritingError('');
  };

  const handleStopRecording = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setRecordingKey(null);
  };

  const handleCheckSpeaking = async (phraseIndex: number, textOverride?: string) => {
    if (!lesson) return;
    const text = (textOverride ?? speakingTranscripts[phraseIndex] ?? '').trim();
    if (!text) {
      setSpeakingError('Avval gapni mikrofonga ayting yoki matn maydoniga yozing.');
      return;
    }
    setSpeakingError('');
    try {
      const res = await apiRequest<SpeakingCheckResult>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/speaking/check`,
        {
          method: 'POST',
          body: { phraseIndex, transcript: text },
        }
      );
      setSpeakingResults((prev) => ({ ...prev, [phraseIndex]: res }));
    } catch (err) {
      setSpeakingError(
        err instanceof Error ? err.message : 'Talaffuzni tekshirib boʻlmadi.'
      );
    }
  };

  const handleStartRecording = (target: string, phraseIndex?: number) => {
    if (recordingKey === target) {
      handleStopRecording();
      return;
    }
    handleStopAudio();
    handleStopRecording();
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setSpeakingError(
        'Brauzeringiz ovoz tanishni qoʻllab-quvvatlamaydi. Quyidagi maydonga yozib tekshirishingiz mumkin.'
      );
      return;
    }
    setSpeakingError('');
    let latestTranscript = '';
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
        latestTranscript = parts.join(' ').trim();
        if (typeof phraseIndex === 'number') {
          setSpeakingTranscripts((prev) => ({ ...prev, [phraseIndex]: latestTranscript }));
        } else {
          setRoleplayAnswer(latestTranscript);
        }
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setSpeakingError(
            'Mikrofon ruxsati berilmadi. Brauzer sozlamasidan mikrofonga ruxsat bering yoki matn sifatida kiriting.'
          );
        } else if (event.error !== 'aborted' && event.error !== 'no-speech') {
          setSpeakingError('Ovozni yozib olishda xatolik yuz berdi. Qaytadan urinib koʻring.');
        }
        setRecordingKey(null);
        recognitionRef.current = null;
      };

      recognition.onend = () => {
        setRecordingKey(null);
        recognitionRef.current = null;
        if (typeof phraseIndex === 'number' && latestTranscript.trim()) {
          void handleCheckSpeaking(phraseIndex, latestTranscript);
        }
      };

      recognitionRef.current = recognition;
      setRecordingKey(target);
      recognition.start();
    } catch {
      setRecordingKey(null);
      setSpeakingError('Mikrofonni ishga tushirib boʻlmadi.');
    }
  };

  const handleResetSpeaking = () => {
    handleStopRecording();
    setSpeakingTranscripts({});
    setSpeakingResults({});
    setRoleplayAnswer('');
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
      setExerciseError(err instanceof Error ? err.message : 'Javoblarni tekshirib boʻlmadi.');
    } finally {
      setCheckingExercises(false);
    }
  };

  const loadVocabQuiz = async (seed: number) => {
    if (!lesson) return;
    setVocabQuizLoading(true);
    setVocabQuizError('');
    setVocabQuizAnswers({});
    setVocabQuizResult(null);
    try {
      const res = await apiRequest<VocabQuizResponse>(
        `/api/lessons/${encodeURIComponent(lesson.id)}/vocab-quiz?seed=${seed}`
      );
      setVocabQuizSeed(res.seed);
      setVocabQuizQuestions(res.questions);
    } catch (err) {
      setVocabQuizError(
        err instanceof Error ? err.message : 'Lugʻat mashqlarini yuklab boʻlmadi.'
      );
    } finally {
      setVocabQuizLoading(false);
    }
  };

  const handleOpenVocabExercises = () => {
    setExercisePart('vocab');
    if (vocabQuizQuestions.length === 0 && !vocabQuizLoading) {
      void loadVocabQuiz(vocabQuizSeed);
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
          },
        }
      );
      setVocabQuizResult(res);
    } catch (err) {
      setVocabQuizError(
        err instanceof Error ? err.message : 'Lugʻat javoblarini tekshirib boʻlmadi.'
      );
    } finally {
      setCheckingVocabQuiz(false);
    }
  };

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
          ? ` Yangi yutuq: ${res.unlockedAchievements.map((a) => a.titleUz).join(', ')}!`
          : '';
      onProgressUpdated(`Dars muvaffaqiyatli yakunlandi (+40 XP)!${achText}`);
    } catch (err) {
      onProgressUpdated(err instanceof Error ? err.message : 'Saqlashda xatolik');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
        Dars yuklanmoqda...
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <p className="text-sm text-[#C8102E] mb-4">{error || 'Dars topilmadi.'}</p>
        <button
          onClick={onBack}
          className="px-4 py-2 text-sm font-medium bg-[#0B1F3A] text-white rounded-lg cursor-pointer"
        >
          Darslarga qaytish
        </button>
      </div>
    );
  }

  const exerciseScore = exerciseResult?.score ?? 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 animate-fade-in">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Darslar roʻyxati
        </button>
        <button
          onClick={() => onOpenTutorWithLesson(lesson)}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-200 rounded-lg hover:border-[#0B1F3A] transition-colors cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#C8102E]" />
          Shu dars boʻyicha AI Ustozdan soʻrash
        </button>
      </div>

      {/* Illustrated Lesson Banner */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mb-8 grid md:grid-cols-12 items-stretch">
        <div className="md:col-span-4 aspect-[4/3] md:aspect-auto bg-slate-100">
          <img
            src={LEVEL_IMAGES[lesson.levelCode]}
            alt={lesson.titleUz}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
          <p className="text-xs text-slate-500 mb-2 tabular-nums">
            {lesson.levelCode}.{lesson.orderInLevel} · {lesson.globalOrder}-dars / 50 · {lesson.categoryUz} · {lesson.durationMinutes} daqiqa
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-1">
            {lesson.titleTr}
          </h1>
          <p className="text-base font-medium text-[#9E7311] mb-3">{lesson.titleUz}</p>
          <p className="text-sm text-slate-600 leading-relaxed">{lesson.summaryUz}</p>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-8 w-fit">
        {(
          [
            { id: 'grammar', label: 'Grammatika', icon: BookOpen },
            { id: 'vocab', label: `Lugʻat (${lesson.vocabulary.length})`, icon: Volume2 },
            { id: 'dialogue', label: `Dinleme (${lesson.dialogue.length})`, icon: Headphones },
            ...(lesson.reading
              ? [
                  {
                    id: 'reading' as const,
                    label: `Okuma (${lesson.reading.questions.length})`,
                    icon: FileText,
                  },
                ]
              : []),
            ...(lesson.writing
              ? [
                  {
                    id: 'writing' as const,
                    label: 'Yazma',
                    icon: PenLine,
                  },
                ]
              : []),
            ...(lesson.speaking
              ? [
                  {
                    id: 'speaking' as const,
                    label: `Konuşma (${lesson.speaking.phrases.length})`,
                    icon: Mic,
                  },
                ]
              : []),
            { id: 'exercises', label: `Mashqlar (${lesson.exercises.length})`, icon: CheckCircle2 },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id ? 'bg-white text-[#0B1F3A] shadow-sm' : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 mb-8">
        {audioError && (
          <div className="mb-6 flex items-start justify-between gap-3 px-4 py-3 bg-[#C8102E]/5 border border-[#C8102E]/25 rounded-lg text-sm text-[#8F0A20]">
            <span>{audioError}</span>
            <button
              onClick={() => setAudioError('')}
              aria-label="Xabarni yopish"
              className="text-xs font-semibold text-[#C8102E] hover:underline shrink-0 cursor-pointer"
            >
              Yopish
            </button>
          </div>
        )}
        {tab === 'grammar' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-4">
                {lesson.grammarTitleUz}
              </h2>
              <GrammarExplanationView content={lesson.grammarExplanationUz} />
            </div>
            <div className="pt-6 border-t border-slate-100 space-y-4">
              <h3 className="text-sm font-semibold text-[#0B1F3A]">Turkcha misollar va tarjimalar</h3>
              {lesson.grammarExamples.map((ex, i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#F8FAFC] border border-slate-200/80 rounded-lg"
                >
                  <div>
                    <p className="text-base font-semibold text-[#0B1F3A]">{ex.tr}</p>
                    <p className="text-sm text-slate-600 mt-0.5">{ex.uz}</p>
                    {ex.noteUz && <p className="text-xs text-[#9E7311] mt-1">{ex.noteUz}</p>}
                  </div>
                  <button
                    onClick={() => handleSpeak(`g-${i}`, ex.tr, 'sentence')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-200 rounded-lg hover:border-[#0B1F3A] shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#C8102E]" />
                    {speakingKey === `g-${i}` ? 'Oʻqilmoqda...' : 'Tinglash'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'vocab' && (() => {
          const totalCount = lesson.vocabulary.length;
          const masteredCount = lesson.vocabulary.filter((v) => localMastered.includes(v.id)).length;
          const progressPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;
          const q = vocabSearch.trim().toLocaleLowerCase('tr-TR');
          const filteredVocab = lesson.vocabulary.filter((v) => {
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
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                    Darsning asosiy soʻz boyligi
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 tabular-nums">
                    {totalCount} ta mavzuga oid soʻz · {masteredCount} tasi oʻzlashtirilgan ({progressPct}%)
                  </p>
                </div>
                <div className="w-full sm:w-52">
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#9E7311] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={vocabSearch}
                    onChange={(e) => setVocabSearch(e.target.value)}
                    placeholder="Soʻz, tarjima yoki misol boʻyicha qidirish..."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-[#0B1F3A] focus:outline-none focus:border-[#0B1F3A]"
                  />
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
                  {(
                    [
                      { id: 'all', label: `Barchasi (${totalCount})` },
                      { id: 'learning', label: `Yodlanmoqda (${totalCount - masteredCount})` },
                      { id: 'mastered', label: `Yodlangan (${masteredCount})` },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setVocabFilter(f.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                        vocabFilter === f.id
                          ? 'bg-white text-[#0B1F3A] shadow-sm'
                          : 'text-slate-600 hover:text-[#0B1F3A]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredVocab.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-lg">
                  Qidiruv yoki filtrga mos soʻz topilmadi.
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredVocab.map((v, idx) => {
                    const mastered = localMastered.includes(v.id);
                    return (
                      <div
                        key={v.id}
                        className={`p-4 border rounded-lg transition-colors flex flex-col justify-between ${
                          mastered ? 'border-[#9E7311]/50 bg-[#F7F1E1]/40' : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <div className="min-w-0">
                              <p className="text-[11px] font-medium text-slate-400 tabular-nums mb-0.5">
                                #{idx + 1}
                              </p>
                              <p className="font-display text-base font-semibold text-[#0B1F3A] leading-snug">
                                {v.wordTr}
                              </p>
                              <p className="text-[11px] text-slate-500">[{v.pronunciationUz}]</p>
                            </div>
                            <button
                              onClick={() => handleSpeak(`v-${v.id}`, v.wordTr, 'word')}
                              aria-label="Talaffuzni tinglash"
                              className="p-2 text-[#C8102E] hover:bg-[#C8102E]/10 rounded-lg transition-colors shrink-0 cursor-pointer"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm font-medium text-slate-800 mb-2.5">{v.meaningUz}</p>
                          <div className="text-xs text-slate-600 bg-slate-50 rounded-md p-2.5 mb-3">
                            <p className="font-medium text-[#0B1F3A]">{v.exampleTr}</p>
                            <p className="mt-0.5">{v.exampleUz}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleToggleVocab(v.id)}
                          className={`w-full py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            mastered
                              ? 'bg-[#9E7311] text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {mastered ? 'Oʻzlashtirilgan' : 'Yodladim deb belgilash'}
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
                    <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                      Dinleme mashqi ({listeningItems.length} ta savol)
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Bitta audioni tinglang — savollar audio matn ketma-ketligiga mos ravishda tuzilgan.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                      {([0.85, 1.0] as const).map((spd) => (
                        <button
                          key={spd}
                          onClick={() => setPlaybackSpeed(spd)}
                          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                            playbackSpeed === spd
                              ? 'bg-white text-[#0B1F3A] shadow-sm'
                              : 'text-slate-600 hover:text-[#0B1F3A]'
                          }`}
                        >
                          {spd === 0.85 ? '0.85x Sekin' : '1.0x Oddiy'}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setShowListeningTranscript((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:border-[#0B1F3A] transition-colors cursor-pointer"
                    >
                      {showListeningTranscript ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          Matnni yashirish
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          Matnni koʻrsatish
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Single Audio Player Card */}
                <div className="p-4 sm:p-5 bg-[#F8FAFC] border border-slate-200 rounded-xl mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center shrink-0">
                      <Headphones className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        Asosiy Dinleme audiosi — {lesson.titleUz}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {speakingKey === 'listen'
                          ? 'Ijro etilmoqda... savollarga ketma-ket javob bering'
                          : `${listeningItems.length} ta ketma-ket savol uchun yagona audio`}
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
                        ? 'bg-[#0B1F3A] hover:bg-[#132D52]'
                        : 'bg-[#C8102E] hover:bg-[#A00C24]'
                    }`}
                  >
                    {speakingKey === 'listen' ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        Toʻxtatish
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Audioni tinglash
                      </>
                    )}
                  </button>
                </div>

                {showListeningTranscript && (
                  <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-lg mb-6 text-sm space-y-2">
                    <p className="font-medium text-[#0B1F3A] leading-relaxed">
                      “{lesson.listeningScriptTr}”
                    </p>
                    <p className="text-slate-500 leading-relaxed">
                      {lesson.listeningTranslationUz}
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
                        className="p-4 sm:p-5 border border-slate-200 rounded-xl bg-white space-y-3"
                      >
                        <p className="text-sm font-semibold text-[#0B1F3A]">
                          <span className="text-[#C8102E] tabular-nums mr-1.5">
                            {qIdx + 1}-savol.
                          </span>
                          {q.promptUz}
                        </p>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const isChosen = chosen === oIdx;
                            const isCorrect = result ? oIdx === result.correctIndex : false;
                            let style = 'border-slate-200 hover:border-[#0B1F3A] text-slate-700';
                            if (result !== null) {
                              if (isCorrect) {
                                style =
                                  'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                              } else if (isChosen) {
                                style = 'border-[#C8102E] bg-[#C8102E]/5 text-[#A00C24]';
                              }
                            } else if (isChosen) {
                              style = 'border-[#0B1F3A] bg-slate-50 text-[#0B1F3A]';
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
                              result.isCorrect ? 'text-emerald-700' : 'text-[#A00C24]'
                            }`}
                          >
                            {result.isCorrect
                              ? 'Toʻgʻri javob!'
                              : 'Notoʻgʻri. Yashil bilan belgilangan toʻgʻri javobni koʻrib chiqing.'}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Listening Summary Bar */}
                {answeredCount > 0 && (
                  <div className="mt-5 p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-[#0B1F3A] tabular-nums">
                      Dinleme natijasi: {correctListenCount} / {listeningItems.length} toʻgʻri ({listenPct}%)
                    </p>
                    <button
                      onClick={handleResetListening}
                      className="text-xs font-semibold text-[#0B1F3A] border border-slate-300 px-3 py-1.5 rounded-lg hover:border-[#0B1F3A] cursor-pointer"
                    >
                      Qayta boshlash
                    </button>
                  </div>
                )}
              </div>

              {/* Dialogue Reference Section */}
              <div className="pt-8 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                      Mavzuga oid muloqot (Dialog — {lesson.dialogue.length} qism)
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Erkak va ayol ovozlarida tabiiy turkcha suhbatni tinglab takrorlang.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handlePlayFullDialogue}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        playingFullDialogue
                          ? 'bg-[#0B1F3A] text-white hover:bg-[#132D52]'
                          : 'bg-[#0B1F3A] text-white hover:bg-[#132D52]'
                      }`}
                    >
                      {playingFullDialogue ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          Toʻxtatish
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Dialogni tinglash
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setShowUzbekDialogue((p) => !p)}
                      className="text-xs font-semibold text-[#0B1F3A] border border-slate-300 px-3 py-1.5 rounded-lg hover:border-[#0B1F3A] cursor-pointer"
                    >
                      {showUzbekDialogue ? 'Tarjimani yashirish' : 'Tarjimani koʻrsatish'}
                    </button>
                  </div>
                </div>
                <div className="space-y-3">
                  {lesson.dialogue.map((line, i) => {
                    const isActive = speakingKey === `d-${i}`;
                    return (
                      <div
                        key={i}
                        className={`p-4 border rounded-lg flex items-start justify-between gap-4 transition-colors ${
                          isActive
                            ? 'border-[#C8102E] bg-[#C8102E]/5'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#C8102E] mb-1 tabular-nums">
                            {i + 1}. {line.speaker}
                          </p>
                          <p className="text-sm sm:text-base font-medium text-[#0B1F3A]">
                            {line.textTr}
                          </p>
                          {showUzbekDialogue && (
                            <p className="text-sm text-slate-500 mt-1">{line.textUz}</p>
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
                          aria-label={isActive ? 'Toʻxtatish' : 'Tinglash'}
                          className={`p-2 rounded-lg shrink-0 cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-[#C8102E] text-white'
                              : 'text-slate-500 hover:text-[#C8102E] hover:bg-slate-50'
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
          const reading = lesson.reading;
          const totalQ = reading.questions.length;
          const answeredCount = Object.keys(readingResultMap).length;
          const correctCount = Object.values(readingResultMap).filter((r) => r.isCorrect).length;
          const scorePct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

          return (
            <div className="space-y-8">
              {/* Header & Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                    Okuma mashqi ({totalQ} ta savol)
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Matnni diqqat bilan oʻqing va quyidagi savollarga ketma-ket javob bering.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                    {([0.85, 1.0] as const).map((spd) => (
                      <button
                        key={spd}
                        onClick={() => setPlaybackSpeed(spd)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                          playbackSpeed === spd
                            ? 'bg-white text-[#0B1F3A] shadow-sm'
                            : 'text-slate-600 hover:text-[#0B1F3A]'
                        }`}
                      >
                        {spd === 0.85 ? '0.85x Sekin' : '1.0x Oddiy'}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowReadingTranslation((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:border-[#0B1F3A] transition-colors cursor-pointer"
                  >
                    {showReadingTranslation ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Tarjimani yashirish
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Tarjimani koʻrsatish
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Editorial Reading Card */}
              <article className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200/80">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#9E7311] mb-1 tabular-nums">
                      {lesson.levelCode} · Okuma
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                      {reading.titleTr}
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">{reading.titleUz}</p>
                  </div>
                  <button
                    onClick={() =>
                      speakingKey === 'reading'
                        ? handleStopAudio()
                        : handleSpeak('reading', reading.textTr, 'sentence')
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white rounded-lg transition-colors shrink-0 cursor-pointer ${
                      speakingKey === 'reading'
                        ? 'bg-[#0B1F3A] hover:bg-[#132D52]'
                        : 'bg-[#C8102E] hover:bg-[#A00C24]'
                    }`}
                  >
                    {speakingKey === 'reading' ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        Toʻxtatish
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        Matnni tinglash
                      </>
                    )}
                  </button>
                </div>

                <p className="text-base sm:text-[17px] leading-[1.8] text-[#0B1F3A] font-medium">
                  {reading.textTr}
                </p>

                {showReadingTranslation && (
                  <div className="pt-4 border-t border-slate-200/80">
                    <p className="text-xs font-semibold text-slate-500 mb-1.5">
                      Oʻzbekcha tarjimasi
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                      {reading.translationUz}
                    </p>
                  </div>
                )}

                {/* Key Words Glossary Strip */}
                {reading.keyWords.length > 0 && (
                  <div className="pt-4 border-t border-slate-200/80">
                    <p className="text-xs font-semibold text-[#0B1F3A] mb-2.5">
                      Tayanch soʻzlar
                    </p>
                    <div className="grid sm:grid-cols-3 gap-2.5">
                      {reading.keyWords.map((kw, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                        >
                          <p className="font-semibold text-[#0B1F3A]">{kw.tr}</p>
                          <p className="text-slate-500 mt-0.5">{kw.uz}</p>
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
                      className="p-4 sm:p-5 border border-slate-200 rounded-xl bg-white space-y-3"
                    >
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        <span className="text-[#C8102E] tabular-nums mr-1.5">
                          {qIdx + 1}-savol.
                        </span>
                        {q.promptUz}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, oIdx) => {
                          const isChosen = chosen === oIdx;
                          const isCorrect = result ? oIdx === result.correctIndex : false;
                          let style = 'border-slate-200 hover:border-[#0B1F3A] text-slate-700';
                          if (result !== null) {
                            if (isCorrect) {
                              style =
                                'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                            } else if (isChosen) {
                              style = 'border-[#C8102E] bg-[#C8102E]/5 text-[#A00C24]';
                            }
                          } else if (isChosen) {
                            style = 'border-[#0B1F3A] bg-slate-50 text-[#0B1F3A]';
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
                            result.isCorrect ? 'text-emerald-700' : 'text-[#A00C24]'
                          }`}
                        >
                          {result.isCorrect
                            ? 'Toʻgʻri javob!'
                            : 'Notoʻgʻri. Yashil bilan belgilangan toʻgʻri javobni koʻrib chiqing.'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Okuma Summary Bar */}
              {answeredCount > 0 && (
                <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[#0B1F3A] tabular-nums">
                    Okuma natijasi: {correctCount} / {totalQ} toʻgʻri ({scorePct}%)
                  </p>
                  <button
                    onClick={handleResetReading}
                    className="text-xs font-semibold text-[#0B1F3A] border border-slate-300 px-3 py-1.5 rounded-lg hover:border-[#0B1F3A] cursor-pointer"
                  >
                    Qayta boshlash
                  </button>
                </div>
              )}
            </div>
          );
        })()}

        {tab === 'writing' && lesson.writing && (() => {
          const writing = lesson.writing;
          const draftWords = writingDraft.trim()
            ? writingDraft.trim().split(/\s+/).filter(Boolean).length
            : 0;
          const wordPct = Math.min(100, Math.round((draftWords / Math.max(1, writing.minWords)) * 100));
          const trChars = ['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü'];

          return (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#9E7311] mb-1 tabular-nums">
                    {lesson.levelCode} · Yazma
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                    {writing.titleUz}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed max-w-3xl">
                    {writing.scenarioUz}
                  </p>
                </div>
                <div className="w-full sm:w-48 shrink-0">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-1 tabular-nums">
                    <span>Soʻz soni</span>
                    <span className="font-semibold text-[#0B1F3A]">
                      {draftWords} / {writing.minWords} ({writing.recommendedWords})
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        draftWords >= writing.minWords ? 'bg-emerald-600' : 'bg-[#9E7311]'
                      }`}
                      style={{ width: `${wordPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Key Phrases + Checklist */}
              <div className="grid md:grid-cols-12 gap-4">
                <div className="md:col-span-7 p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-2.5">
                  <p className="text-xs font-semibold text-[#0B1F3A]">
                    Tavsiya etilgan iboralar (bosib matnga qoʻshing)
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
                              : 'border-slate-200 bg-white text-[#0B1F3A] hover:border-[#0B1F3A]'
                          }`}
                        >
                          <span className="font-semibold">{kp.tr}</span>
                          <span className="text-slate-500 ml-1.5">— {kp.uz}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="md:col-span-5 p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-2">
                  <p className="text-xs font-semibold text-[#0B1F3A]">
                    Baholash mezonlari
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {writing.checklistUz.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#9E7311] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Editor Card */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    Turkcha harflar:
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {trChars.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => handleInsertIntoWriting(ch)}
                        className="w-8 h-8 text-sm font-semibold bg-white border border-slate-200 rounded-md text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-slate-50 transition-colors cursor-pointer"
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
                  placeholder="Javobingizni turk tilida shu yerga yozing... (qoralama avtomatik saqlanadi)"
                  className="w-full p-4 text-sm sm:text-base leading-relaxed text-[#0B1F3A] bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0B1F3A] resize-y"
                />
              </div>

              {writingError && (
                <p className="text-xs font-medium text-[#C8102E]">{writingError}</p>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleCheckWriting}
                  disabled={checkingWriting}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {checkingWriting ? 'Tekshirilmoqda...' : 'Tekshirish'}
                </button>
                <button
                  onClick={handleShowWritingModel}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:border-[#0B1F3A] transition-colors cursor-pointer"
                >
                  {writingModel ? (
                    <>
                      <EyeOff className="w-4 h-4" />
                      Namuna javobni yashirish
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" />
                      Namuna javobni koʻrish
                    </>
                  )}
                </button>
                {writingDraft && (
                  <button
                    onClick={handleClearWriting}
                    className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#C8102E] transition-colors cursor-pointer"
                  >
                    Tozalash
                  </button>
                )}
              </div>

              {/* Instant Evaluation Card */}
              {writingResult && (
                <div className="p-5 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Yozma baho (avtomatik tahlil)
                      </p>
                      <p className="font-display text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                        {writingResult.score} / 100
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-600 tabular-nums">
                      <span>
                        Soʻzlar:{' '}
                        <strong className={writingResult.wordCount >= writingResult.minWords ? 'text-emerald-700' : 'text-[#9E7311]'}>
                          {writingResult.wordCount} / {writingResult.minWords}
                        </strong>
                      </span>
                      <span>
                        Gaplar: <strong className="text-[#0B1F3A]">{writingResult.sentenceCount}</strong>
                      </span>
                      <span>
                        Iboralar:{' '}
                        <strong className="text-[#0B1F3A]">
                          {writingResult.usedPhrases.length} / {writing.keyPhrases.length}
                        </strong>
                      </span>
                      <span>
                        Tinish belgilari:{' '}
                        <strong className={writingResult.hasPunctuation && writingResult.hasCapitalization ? 'text-emerald-700' : 'text-[#9E7311]'}>
                          {writingResult.hasPunctuation && writingResult.hasCapitalization ? 'Toʻgʻri' : 'Tekshiring'}
                        </strong>
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#0B1F3A]">Tavsiyalar:</p>
                    <ul className="space-y-1 text-sm text-slate-700">
                      {writingResult.tipsUz.map((tip, idx) => (
                        <li key={idx}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Model Answer Card */}
              {writingModel && (
                <article className="p-5 sm:p-6 bg-white border border-[#9E7311]/40 rounded-xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#9E7311]">
                        Namuna javob
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Matnni tinglab oʻz javobingiz bilan solishtiring.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setShowWritingModelUz((p) => !p)}
                        className="px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:border-[#0B1F3A] cursor-pointer"
                      >
                        {showWritingModelUz ? 'Tarjimani yashirish' : 'Tarjimani koʻrsatish'}
                      </button>
                      <button
                        onClick={() =>
                          speakingKey === 'writing-model'
                            ? handleStopAudio()
                            : handleSpeak('writing-model', writingModel.modelAnswerTr, 'sentence')
                        }
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white rounded-lg cursor-pointer ${
                          speakingKey === 'writing-model'
                            ? 'bg-[#0B1F3A] hover:bg-[#132D52]'
                            : 'bg-[#C8102E] hover:bg-[#A00C24]'
                        }`}
                      >
                        {speakingKey === 'writing-model' ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" />
                            Toʻxtatish
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            Namuna matnni tinglash
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="text-base leading-[1.8] text-[#0B1F3A] font-medium">
                    {writingModel.modelAnswerTr}
                  </p>
                  {showWritingModelUz && (
                    <p className="text-sm leading-relaxed text-slate-600 pt-3 border-t border-slate-100">
                      {writingModel.modelAnswerUz}
                    </p>
                  )}
                </article>
              )}
            </div>
          );
        })()}

        {tab === 'speaking' && lesson.speaking && (() => {
          const speaking = lesson.speaking;
          const totalPhrases = speaking.phrases.length;
          const resultList = Object.values(speakingResults);
          const practicedCount = resultList.length;
          const avgScore =
            practicedCount > 0
              ? Math.round(resultList.reduce((acc, r) => acc + r.score, 0) / practicedCount)
              : 0;
          const roleplayGender = inferSpeakerGender(speaking.roleplaySpeaker);

          return (
            <div className="space-y-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#9E7311] mb-1 tabular-nums">
                    {lesson.levelCode} · Konuşma
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                    {speaking.titleUz}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                    {speaking.scenarioUz}
                  </p>
                </div>
                <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200 shrink-0 w-fit">
                  {([0.85, 1.0] as const).map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                        playbackSpeed === spd
                          ? 'bg-white text-[#0B1F3A] shadow-sm'
                          : 'text-slate-600 hover:text-[#0B1F3A]'
                      }`}
                    >
                      {spd === 0.85 ? '0.85x Sekin' : '1.0x Oddiy'}
                    </button>
                  ))}
                </div>
              </div>

              {speakingError && (
                <div className="px-4 py-3 bg-[#C8102E]/5 border border-[#C8102E]/25 rounded-lg text-xs sm:text-sm text-[#8F0A20] flex items-center justify-between gap-3">
                  <span>{speakingError}</span>
                  <button
                    onClick={() => setSpeakingError('')}
                    className="text-xs font-semibold text-[#C8102E] hover:underline shrink-0 cursor-pointer"
                  >
                    Yopish
                  </button>
                </div>
              )}

              {/* Shadowing / Repeat Cards */}
              <div className="space-y-4">
                {speaking.phrases.map((phrase, idx) => {
                  const isPlaying = speakingKey === `sp-${idx}`;
                  const isRec = recordingKey === `phrase-${idx}`;
                  const result = speakingResults[idx];
                  const transcriptVal = speakingTranscripts[idx] ?? '';
                  return (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#C8102E] mb-1 tabular-nums">
                            {idx + 1}-gap
                          </p>
                          <p className="font-display text-lg font-semibold text-[#0B1F3A] leading-snug">
                            {phrase.tr}
                          </p>
                          <p className="text-sm text-slate-600 mt-0.5">{phrase.uz}</p>
                          <p className="text-xs text-[#9E7311] mt-1">
                            Talaffuz eslatmasi: {phrase.tipUz}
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
                                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                                : 'bg-white text-[#0B1F3A] border-slate-300 hover:border-[#0B1F3A]'
                            }`}
                          >
                            {isPlaying ? (
                              <>
                                <Square className="w-3.5 h-3.5 fill-current" />
                                Toʻxtatish
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 text-[#C8102E]" />
                                Tinglash
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => handleStartRecording(`phrase-${idx}`, idx)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-lg transition-colors cursor-pointer ${
                              isRec
                                ? 'bg-[#0B1F3A] hover:bg-[#132D52]'
                                : 'bg-[#C8102E] hover:bg-[#A00C24]'
                            }`}
                          >
                            {isRec ? (
                              <>
                                <MicOff className="w-3.5 h-3.5" />
                                Tinglanmoqda... (toʻxtatish)
                              </>
                            ) : (
                              <>
                                <Mic className="w-3.5 h-3.5" />
                                Talaffuz qilish
                              </>
                            )}
                          </button>
                        </div>
                      </div>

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
                          placeholder="Mikrofon matni bu yerda chiqadi (yoki qoʻlda kiriting)..."
                          className="flex-1 px-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-[#0B1F3A] focus:outline-none focus:border-[#0B1F3A]"
                        />
                        <button
                          onClick={() => handleCheckSpeaking(idx)}
                          className="px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:border-[#0B1F3A] shrink-0 cursor-pointer"
                        >
                          Tekshirish
                        </button>
                      </div>

                      {/* Word-by-word Accuracy Result */}
                      {result && (
                        <div className="p-3.5 bg-white border border-slate-200 rounded-lg space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-xs font-semibold tabular-nums ${
                                result.score >= 70 ? 'text-emerald-700' : 'text-[#A00C24]'
                              }`}
                            >
                              Aniqlik: {result.score}% ({result.matchedCount}/{result.totalCount} soʻz)
                            </span>
                            <span className="text-xs text-slate-500">{result.feedbackUz}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {result.wordResults.map((wr, wIdx) => (
                              <span
                                key={wIdx}
                                className={`px-2 py-0.5 text-xs font-medium rounded border ${
                                  wr.matched
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                    : 'bg-[#C8102E]/5 border-[#C8102E]/25 text-[#A00C24]'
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
                <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[#0B1F3A] tabular-nums">
                    Konuşma natijasi: {practicedCount} / {totalPhrases} gap mashq qilindi · Oʻrtacha aniqlik: {avgScore}%
                  </p>
                  <button
                    onClick={handleResetSpeaking}
                    className="text-xs font-semibold text-[#0B1F3A] border border-slate-300 px-3 py-1.5 rounded-lg hover:border-[#0B1F3A] cursor-pointer"
                  >
                    Qayta boshlash
                  </button>
                </div>
              )}

              {/* Mini-Roleplay Section */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                      Mini-muloqot (Rol oʻyini)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Suhbatdosh savolini tinglang va baland ovozda erkin javob bering.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setShowRoleplayTranslation((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:border-[#0B1F3A] cursor-pointer"
                    >
                      {showRoleplayTranslation ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          Tarjimani yashirish
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          Tarjimani koʻrsatish
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setShowRoleplayReplies((p) => !p)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:border-[#0B1F3A] cursor-pointer"
                    >
                      {showRoleplayReplies ? 'Namunalarni yashirish' : 'Namuna javoblar'}
                    </button>
                  </div>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-semibold text-[#C8102E] mb-1">
                        {speaking.roleplaySpeaker}
                      </p>
                      <p className="font-display text-lg font-semibold text-[#0B1F3A]">
                        “{speaking.roleplayPromptTr}”
                      </p>
                      {showRoleplayTranslation && (
                        <p className="text-sm text-slate-500 mt-1">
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
                          ? 'bg-[#0B1F3A] hover:bg-[#132D52]'
                          : 'bg-[#C8102E] hover:bg-[#A00C24]'
                      }`}
                    >
                      {speakingKey === 'roleplay-q' ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          Toʻxtatish
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          Savolni tinglash
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={roleplayAnswer}
                      onChange={(e) => setRoleplayAnswer(e.target.value)}
                      placeholder="Javobingiz bu yerda aks etadi (yoki yozishingiz mumkin)..."
                      className="flex-1 px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0B1F3A] focus:outline-none focus:border-[#0B1F3A]"
                    />
                    <button
                      onClick={() => handleStartRecording('roleplay')}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white rounded-lg shrink-0 cursor-pointer ${
                        recordingKey === 'roleplay'
                          ? 'bg-[#0B1F3A] hover:bg-[#132D52]'
                          : 'bg-[#C8102E] hover:bg-[#A00C24]'
                      }`}
                    >
                      {recordingKey === 'roleplay' ? (
                        <>
                          <MicOff className="w-3.5 h-3.5" />
                          Toʻxtatish
                        </>
                      ) : (
                        <>
                          <Mic className="w-3.5 h-3.5" />
                          Javob berish
                        </>
                      )}
                    </button>
                  </div>

                  {showRoleplayReplies && (
                    <div className="pt-3 border-t border-slate-100 space-y-2.5">
                      <p className="text-xs font-semibold text-[#9E7311]">
                        Namuna javob variantlari:
                      </p>
                      {speaking.suggestedReplies.map((rep, rIdx) => (
                        <div
                          key={rIdx}
                          className="p-3 bg-[#F8FAFC] border border-slate-200 rounded-lg flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#0B1F3A]">{rep.tr}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{rep.uz}</p>
                          </div>
                          <button
                            onClick={() =>
                              handleSpeak(`rep-${rIdx}`, rep.tr, 'dialogue')
                            }
                            aria-label="Namunani tinglash"
                            className="p-2 text-[#C8102E] hover:bg-[#C8102E]/10 rounded-lg shrink-0 cursor-pointer"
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  Interaktiv mashqlar
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Mashqlar ikki qismdan iborat: grammatika va mavzuga oid lugʻat sinovlari.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 w-fit shrink-0">
                <button
                  onClick={() => setExercisePart('grammar')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    exercisePart === 'grammar'
                      ? 'bg-white text-[#0B1F3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Grammatika mashqlari ({lesson.exercises.length})
                </button>
                <button
                  onClick={handleOpenVocabExercises}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    exercisePart === 'vocab'
                      ? 'bg-white text-[#0B1F3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Lugʻat mashqlari ({vocabQuizQuestions.length || Math.min(8, lesson.vocabulary.length)})
                </button>
              </div>
            </div>

            {exercisePart === 'grammar' && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                    1-qism: Grammatika mashqlari
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lesson.grammarTitleUz} mavzusini mustahkamlash uchun savollar.
                  </p>
                </div>

                {lesson.exercises.map((ex, i) => {
                  const fb = exerciseResult?.feedback.find((f) => f.exerciseId === ex.id);
                  const isRight = Boolean(fb?.isCorrect);
                  return (
                    <div key={ex.id} className="p-5 border border-slate-200 rounded-xl space-y-3">
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        {i + 1}. {ex.promptUz}
                      </p>
                      {ex.sentenceTr && (
                        <p className="text-sm font-mono text-slate-600 bg-slate-50 px-3 py-2 rounded">
                          {ex.sentenceTr}
                        </p>
                      )}
                      {ex.type === 'multiple_choice' && ex.options ? (
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {ex.options.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => {
                                setExerciseAnswers((prev) => ({ ...prev, [ex.id]: opt }));
                                setExerciseResult(null);
                              }}
                              className={`text-left px-4 py-2.5 text-sm border rounded-lg transition-colors cursor-pointer ${
                                exerciseAnswers[ex.id] === opt
                                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                                  : 'border-slate-200 hover:border-[#0B1F3A] text-slate-700'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <input
                          type="text"
                          value={exerciseAnswers[ex.id] || ''}
                          onChange={(e) => {
                            setExerciseAnswers((prev) => ({ ...prev, [ex.id]: e.target.value }));
                            setExerciseResult(null);
                          }}
                          placeholder="Javobingizni yozing..."
                          className="w-full sm:w-80 px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:border-[#0B1F3A] focus:outline-none"
                        />
                      )}
                      {fb && (
                        <p
                          className={`text-xs font-medium ${
                            isRight ? 'text-emerald-700' : 'text-[#A00C24]'
                          }`}
                        >
                          {isRight
                            ? `Toʻgʻri! ${fb.explanationUz}`
                            : `Xato. Toʻgʻri javob: "${fb.correctAnswer}". ${fb.explanationUz}`}
                        </p>
                      )}
                    </div>
                  );
                })}

                {exerciseError && (
                  <p className="text-xs font-medium text-[#C8102E]">{exerciseError}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={handleCheckExercises}
                      disabled={checkingExercises}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {checkingExercises ? 'Tekshirilmoqda...' : 'Javoblarni tekshirish'}
                    </button>
                    {exerciseResult && (
                      <p className="text-sm font-semibold text-[#0B1F3A] tabular-nums">
                        Grammatika natijasi: {exerciseScore}% ({exerciseResult.correctCount}/{exerciseResult.totalCount})
                      </p>
                    )}
                  </div>
                  <button
                    onClick={handleOpenVocabExercises}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E7311] hover:underline cursor-pointer"
                  >
                    2-qism: Lugʻat mashqlariga oʻtish
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {exercisePart === 'vocab' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                      2-qism: Lugʻat mashqlari
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      Darsdagi {lesson.vocabulary.length} ta soʻzdan tuzilgan tasodifiy 8 ta savol (tarjima va gap ichida qoʻllash).
                    </p>
                  </div>
                  <button
                    onClick={() => void loadVocabQuiz(vocabQuizSeed + 1)}
                    disabled={vocabQuizLoading}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:border-[#0B1F3A] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <RotateCw className={`w-3.5 h-3.5 ${vocabQuizLoading ? 'animate-spin' : ''}`} />
                    Yangi savollar
                  </button>
                </div>

                {vocabQuizLoading ? (
                  <div className="py-12 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl">
                    Lugʻat mashqlari tayyorlanmoqda...
                  </div>
                ) : vocabQuizQuestions.length === 0 ? (
                  <div className="py-12 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl">
                    {vocabQuizError || 'Ushbu dars uchun lugʻat mashqlari topilmadi.'}
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {vocabQuizQuestions.map((vq, idx) => {
                        const fb = vocabQuizResult?.feedback.find((f) => f.questionId === vq.id);
                        const isRight = Boolean(fb?.isCorrect);
                        const selected = vocabQuizAnswers[vq.id];
                        return (
                          <div
                            key={vq.id}
                            className="p-5 border border-slate-200 rounded-xl bg-white space-y-3"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[#9E7311] mb-1 tabular-nums">
                                  {idx + 1}-savol ·{' '}
                                  {vq.kind === 'tr_to_uz'
                                    ? 'Turkcha → Oʻzbekcha'
                                    : vq.kind === 'uz_to_tr'
                                      ? 'Oʻzbekcha → Turkcha'
                                      : 'Gap ichida qoʻllash'}
                                </p>
                                <p className="text-sm font-semibold text-[#0B1F3A]">
                                  {vq.promptUz}
                                </p>
                              </div>
                              {vq.audioTextTr && (
                                <button
                                  onClick={() => handleSpeak(`vq-${vq.id}`, vq.audioTextTr!, 'word')}
                                  aria-label="Soʻzni tinglash"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-slate-50 border border-slate-200 rounded-lg hover:border-[#0B1F3A] shrink-0 cursor-pointer"
                                >
                                  <Volume2 className="w-3.5 h-3.5 text-[#C8102E]" />
                                  {speakingKey === `vq-${vq.id}` ? 'Oʻqilmoqda...' : 'Tinglash'}
                                </button>
                              )}
                            </div>

                            {vq.wordTr && (
                              <p className="font-display text-lg font-semibold text-[#0B1F3A] bg-[#F8FAFC] px-3.5 py-2 rounded-lg border border-slate-200/80 w-fit">
                                {vq.wordTr}
                              </p>
                            )}

                            {vq.sentenceTr && (
                              <p className="text-sm sm:text-base font-medium text-[#0B1F3A] bg-[#F8FAFC] px-3.5 py-2.5 rounded-lg border border-slate-200/80">
                                {vq.sentenceTr}
                              </p>
                            )}

                            <div className="grid sm:grid-cols-2 gap-2.5">
                              {vq.options.map((opt) => {
                                const isChosen = selected === opt;
                                const isCorrectOpt = fb ? opt === fb.correctAnswer : false;
                                let style = 'border-slate-200 hover:border-[#0B1F3A] text-slate-700';
                                if (fb) {
                                  if (isCorrectOpt) {
                                    style =
                                      'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                                  } else if (isChosen) {
                                    style = 'border-[#C8102E] bg-[#C8102E]/5 text-[#A00C24]';
                                  }
                                } else if (isChosen) {
                                  style = 'border-[#0B1F3A] bg-[#0B1F3A] text-white';
                                }
                                return (
                                  <button
                                    key={opt}
                                    onClick={() => {
                                      setVocabQuizAnswers((prev) => ({ ...prev, [vq.id]: opt }));
                                      setVocabQuizResult(null);
                                    }}
                                    className={`text-left px-4 py-2.5 text-sm border rounded-lg transition-colors cursor-pointer ${style}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>

                            {fb && (
                              <p
                                className={`text-xs font-medium ${
                                  isRight ? 'text-emerald-700' : 'text-[#A00C24]'
                                }`}
                              >
                                {isRight ? 'Toʻgʻri! ' : `Notoʻgʻri. Toʻgʻri javob: "${fb.correctAnswer}". `}
                                {fb.explanationUz}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {vocabQuizError && (
                      <p className="text-xs font-medium text-[#C8102E]">{vocabQuizError}</p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          onClick={handleCheckVocabQuiz}
                          disabled={checkingVocabQuiz}
                          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          {checkingVocabQuiz ? 'Tekshirilmoqda...' : 'Javoblarni tekshirish'}
                        </button>
                        {vocabQuizResult && (
                          <p className="text-sm font-semibold text-[#0B1F3A] tabular-nums">
                            Lugʻat mashqlari natijasi: {vocabQuizResult.score}% ({vocabQuizResult.correctCount}/{vocabQuizResult.totalCount})
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => setExercisePart('grammar')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:underline cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        1-qism: Grammatika mashqlariga qaytish
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Navigation & Complete Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {prevLessonId && (
            <button
              onClick={() => onOpenLesson(prevLessonId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B1F3A] bg-white border border-slate-200 rounded-lg hover:border-[#0B1F3A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Oldingi dars
            </button>
          )}
          {nextLessonId && (
            <button
              onClick={() => onOpenLesson(nextLessonId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B1F3A] bg-white border border-slate-200 rounded-lg hover:border-[#0B1F3A] transition-colors cursor-pointer"
            >
              Keyingi dars
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          onClick={handleCompleteLesson}
          disabled={completing}
          className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg transition-colors w-full sm:w-auto cursor-pointer ${
            localDone
              ? 'bg-[#9E7311] text-white hover:bg-[#825e0d]'
              : 'bg-[#C8102E] text-white hover:bg-[#A00C24]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {completing
            ? 'Saqlanmoqda...'
            : localDone
              ? 'Dars tugatilgan (Qayta saqlash)'
              : 'Darsni yakunlash (+40 XP)'}
        </button>
      </div>
    </div>
  );
}
