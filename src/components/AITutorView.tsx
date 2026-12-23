import { Send, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { speakTurkishText } from '../lib/audio';
import type { Lesson, LevelCode, TutorMessage, UserProfile } from '../types/academy';

interface AITutorViewProps {
  user: UserProfile | null;
  contextLesson: Lesson | null;
  onClearContextLesson: () => void;
  onRequireAuth: () => void;
  onNotify: (msg: string) => void;
}

const STARTER_PROMPTS = [
  'Unlilar uygʻunligini sodda misollar bilan tushuntirib bering.',
  'Kafeda buyurtma berish boʻyicha qisqa dialog tuzaylik.',
  '"Ben dün okula gidiyorum" — bu gapdagi xatoni tuzating.',
  'B1 darajasi uchun 5 ta foydali bogʻlovchi va misol bering.',
];

export function AITutorView({
  user,
  contextLesson,
  onClearContextLesson,
  onRequireAuth,
  onNotify,
}: AITutorViewProps) {
  const [level, setLevel] = useState<LevelCode>(user?.currentLevel || 'A1');
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      role: 'assistant',
      content:
        'Assalomu alaykum! Men TÜRKÇE AKADEMİ ning AI turk tili oʻqituvchisiman. A1 dan C1 gacha 50 ta dars dasturini bilaman. Menga oʻzbek yoki turk tilida savol bering — grammatikani tushuntiraman, xatolaringizni tuzataman va birga mashq qilamiz.',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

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
        onNotify(`Yangi yutuq: ${res.unlockedAchievements.map((a) => a.titleUz).join(', ')}!`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI javob bera olmadi.');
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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-[#C8102E] mb-1">Shaxsiy sunʼiy intellekt ustozi</p>
          <h1 className="font-display text-3xl font-semibold text-[#0B1F3A]">
            AI Turk Tili Oʻqituvchisi
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="tutor-level" className="text-xs font-medium text-slate-600">
            Daraja:
          </label>
          <select
            id="tutor-level"
            value={level}
            onChange={(e) => setLevel(e.target.value as LevelCode)}
            className="px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded-lg focus:border-[#0B1F3A] focus:outline-none"
          >
            {(['A1', 'A2', 'B1', 'B2', 'C1'] as LevelCode[]).map((lv) => (
              <option key={lv} value={lv}>
                {lv}
              </option>
            ))}
          </select>
        </div>
      </div>

      {contextLesson && (
        <div className="mb-4 px-4 py-3 bg-[#0B1F3A]/5 border border-[#0B1F3A]/15 rounded-lg flex items-center justify-between gap-4 text-sm">
          <p className="text-[#0B1F3A]">
            Faol dars konteksti: <span className="font-semibold">{contextLesson.levelCode}.{contextLesson.orderInLevel} — {contextLesson.titleTr}</span>
          </p>
          <button
            onClick={onClearContextLesson}
            className="text-xs font-medium text-slate-600 hover:text-[#C8102E] cursor-pointer"
          >
            Bekor qilish
          </button>
        </div>
      )}

      {/* Chat Container */}
      <div className="bg-white border border-slate-200 rounded-xl flex flex-col h-[540px] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-[#F8FAFC] border border-slate-200 text-[#0B1F3A]'
                }`}
              >
                {m.content}
                {m.role === 'assistant' && idx > 0 && (
                  <button
                    onClick={() => {
                      setError('');
                      speakTurkishText(m.content, 'sentence').catch((err) => {
                        setError(
                          err instanceof Error ? err.message : 'Turkcha audioni ijro etib boʻlmadi.'
                        );
                      });
                    }}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#C8102E] transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Tinglash
                  </button>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-500">
                Ustoz javob tayyorlamoqda...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {error && (
          <div className="mx-5 mb-3 px-4 py-2.5 text-xs text-[#A00C24] bg-[#C8102E]/5 border border-[#C8102E]/20 rounded-lg">
            {error}
          </div>
        )}

        {/* Quick prompts */}
        {messages.length <= 1 && (
          <div className="px-5 pb-3 flex flex-wrap gap-2">
            {STARTER_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => sendMessage(p)}
                className="text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors text-left cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              user
                ? 'Turkcha yoki oʻzbekcha savolingizni yozing...'
                : 'Suhbatni boshlash uchun avval tizimga kiring...'
            }
            className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0B1F3A] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C8102E] rounded-lg hover:bg-[#A00C24] disabled:opacity-60 transition-colors shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Yuborish</span>
          </button>
        </form>
      </div>
    </div>
  );
}
