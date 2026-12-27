import { Send, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { speakTurkishText } from '../lib/audio';
import { useLanguage } from '../lib/i18n';
import { STORYBOOK_BOSPHORUS_BG } from '../lib/images';
import type { Lesson, LevelCode, TutorMessage, UserProfile } from '../types/academy';

interface AITutorViewProps {
  user: UserProfile | null;
  contextLesson: Lesson | null;
  onClearContextLesson: () => void;
  onRequireAuth: () => void;
  onNotify: (msg: string) => void;
}

export function AITutorView({
  user,
  contextLesson,
  onClearContextLesson,
  onRequireAuth,
  onNotify,
}: AITutorViewProps) {
  const { lang, t } = useLanguage();
  const [level, setLevel] = useState<LevelCode>(user?.currentLevel || 'A1');
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      role: 'assistant',
      content: t.tutor.welcome,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'assistant') {
        return [{ ...prev[0], content: t.tutor.welcome }];
      }
      return prev;
    });
  }, [t.tutor.welcome]);

  useEffect(() => {
    if (user) setLevel(user.currentLevel);
  }, [user]);

  useEffect(() => {
    if (contextLesson) setLevel(contextLesson.levelCode);
  }, [contextLesson]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!user) {
      onRequireAuth();
      return;
    }
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: TutorMessage = {
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await apiRequest<{
        reply: string;
        unlockedAchievements?: Array<{ titleUz: string }>;
      }>('/api/ai/tutor', {
        method: 'POST',
        body: {
          message: trimmed,
          level,
          lessonId: contextLesson?.id,
          history: messages.slice(-8),
          language: lang,
        },
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res.reply,
          timestamp: new Date().toISOString(),
        },
      ]);
      if (res.unlockedAchievements && res.unlockedAchievements.length > 0) {
        onNotify(`${t.toasts.newAchievement} ${res.unlockedAchievements.map((a) => a.titleUz).join(', ')}!`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t.tutor.errorReply);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="clay-frame rounded-[32px] mb-6">
        <div className="story-page-banner rounded-[24px] px-6 sm:px-8 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <img
            src={STORYBOOK_BOSPHORUS_BG}
            alt=""
            aria-hidden="true"
            className="story-banner-img absolute inset-0 w-full h-full object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 story-banner-scrim"
          />
          <div className="relative z-10">
            <p className="text-xs font-semibold story-banner-kicker mb-1">{t.tutor.kicker}</p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold story-banner-title">
              {t.tutor.title}
            </h1>
          </div>
          <div className="relative z-10 banner-cta-light flex items-center gap-2 px-3.5 py-2 rounded-full w-fit shadow-sm">
            <label htmlFor="tutor-level" className="text-xs font-semibold text-[#0F1F33]">
              {t.tutor.levelLabel}
            </label>
            <select
              id="tutor-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as LevelCode)}
              className="px-2.5 py-1 text-sm font-semibold !bg-[#F1F5F9] !border-[#CBD7E4] !text-[#0F1F33] border rounded-full focus:outline-none"
            >
              {(['A1', 'A2', 'B1', 'B2', 'C1'] as LevelCode[]).map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {contextLesson && (
        <div className="mb-4 px-4 py-3 bg-[#2C221E]/5 border border-[#2C221E]/15 rounded-lg flex items-center justify-between gap-4 text-sm">
          <p className="text-[#2C221E]">
            {t.tutor.activeLesson} <span className="font-semibold">{contextLesson.levelCode}.{contextLesson.orderInLevel} — {contextLesson.titleTr}</span>
          </p>
          <button
            onClick={onClearContextLesson}
            className="text-xs font-medium text-[#6B5E56] hover:text-[#B85C4F] cursor-pointer"
          >
            {t.tutor.clearLesson}
          </button>
        </div>
      )}

      {/* Chat Container */}
      <div className="bg-white border border-[#E8DFD6] rounded-xl flex flex-col h-[540px] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-[#2C221E] text-white'
                    : 'bg-[#FBF8F5] border border-[#E8DFD6] text-[#2C221E]'
                }`}
              >
                {m.content}
                {m.role === 'assistant' && idx > 0 && (
                  <button
                    onClick={() => {
                      setError('');
                      speakTurkishText(m.content, 'sentence').catch((err) => {
                        setError(
                          err instanceof Error ? err.message : t.home.audioError
                        );
                      });
                    }}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#7D7067] hover:text-[#B85C4F] transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {t.tutor.listen}
                  </button>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[#FBF8F5] border border-[#E8DFD6] rounded-xl px-4 py-3 text-sm text-[#7D7067]">
                {t.tutor.thinking}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {error && (
          <div className="mx-5 mb-3 px-4 py-2.5 text-xs text-[#944237] bg-[#B85C4F]/5 border border-[#B85C4F]/20 rounded-lg">
            {error}
          </div>
        )}

        {/* Quick prompts */}
        {messages.length <= 1 && (
          <div className="px-5 pb-3 flex flex-wrap gap-2">
            {t.tutor.starters.map((p) => (
              <button
                key={p}
                onClick={() => sendMessage(p)}
                className="text-xs text-[#6B5E56] bg-[#F4EEE7] hover:bg-[#E8DFD6] px-3 py-1.5 rounded-lg transition-colors text-left cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-[#E8DFD6] flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={user ? t.tutor.placeholderAuth : t.tutor.placeholderGuest}
            className="flex-1 px-4 py-2.5 text-sm bg-[#FBF8F5] border border-[#E8DFD6] rounded-lg focus:bg-white focus:border-[#2C221E] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#B85C4F] rounded-lg hover:bg-[#944237] disabled:opacity-60 transition-colors shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t.tutor.send}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
