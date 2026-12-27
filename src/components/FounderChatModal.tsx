import {
  ArrowLeft,
  Check,
  CheckCheck,
  Lock,
  MessageCircle,
  Search,
  Send,
  UserCheck,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { apiRequest, getAuthToken } from '../lib/api';
import type {
  FounderChatMessage,
  FounderChatStatus,
  FounderChatThreadSummary,
  UserProfile,
} from '../types/academy';

interface FounderChatModalProps {
  open: boolean;
  user: UserProfile | null;
  status: FounderChatStatus;
  onClose: () => void;
  onRequireAuth: () => void;
  onStatusUpdated: (next: FounderChatStatus) => void;
}

const MAX_LEN = 2000;

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString('uz-UZ', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function formatDateLabel(iso: string): string {
  try {
    const d = new Date(iso);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return 'Bugun';
    return d.toLocaleDateString('uz-UZ', { day: '2-digit', month: 'short' });
  } catch {
    return '';
  }
}

function makeClientMsgId(): string {
  return `cm_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function mergeUniqueMessages(
  existing: FounderChatMessage[],
  incoming: FounderChatMessage
): FounderChatMessage[] {
  if (existing.some((m) => m.id === incoming.id)) {
    return existing.map((m) => (m.id === incoming.id ? incoming : m));
  }
  const next = [...existing, incoming];
  next.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  return next;
}

export function FounderChatModal({
  open,
  user,
  status,
  onClose,
  onRequireAuth,
  onStatusUpdated,
}: FounderChatModalProps) {
  const [messages, setMessages] = useState<FounderChatMessage[]>([]);
  const [threads, setThreads] = useState<FounderChatThreadSummary[]>([]);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [threadSearch, setThreadSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [wsConnected, setWsConnected] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);
  const retryCountRef = useRef(0);
  const selectedThreadIdRef = useRef<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    selectedThreadIdRef.current = selectedThreadId;
  }, [selectedThreadId]);

  const isFounder = Boolean(user && status.isFounder);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  const refreshStatus = useCallback(async () => {
    if (!user) return;
    try {
      const next = await apiRequest<FounderChatStatus>('/api/founder-chat/status');
      onStatusUpdated(next);
    } catch {
      // ignore transient error
    }
  }, [user, onStatusUpdated]);

  const loadInbox = useCallback(async () => {
    if (!user || !status.isFounder) return;
    try {
      const res = await apiRequest<{ threads: FounderChatThreadSummary[] }>(
        '/api/founder-chat/inbox'
      );
      setThreads(res.threads);
      const unreadTotal = res.threads.reduce((sum, t) => sum + t.unreadCount, 0);
      onStatusUpdated({
        isFounder: true,
        unreadCount: unreadTotal,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Murojaatlar roʻyxatini yuklab boʻlmadi.');
    }
  }, [user, status.isFounder, onStatusUpdated]);

  const loadMyThread = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const res = await apiRequest<{ messages: FounderChatMessage[] }>(
        '/api/founder-chat/my-thread'
      );
      setMessages(res.messages);
      await apiRequest('/api/founder-chat/my-thread/read', { method: 'POST' }).catch(() => {});
      await refreshStatus();
      scrollToBottom();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Suhbatni yuklab boʻlmadi.');
    } finally {
      setLoading(false);
    }
  }, [user, refreshStatus, scrollToBottom]);

  const loadFounderThread = useCallback(
    async (threadUserId: string) => {
      setLoading(true);
      setError('');
      try {
        const res = await apiRequest<{ messages: FounderChatMessage[] }>(
          `/api/founder-chat/threads/${encodeURIComponent(threadUserId)}`
        );
        setMessages(res.messages);
        await apiRequest(
          `/api/founder-chat/threads/${encodeURIComponent(threadUserId)}/read`,
          { method: 'POST' }
        ).catch(() => {});
        await loadInbox();
        scrollToBottom();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Suhbatni ochib boʻlmadi.');
      } finally {
        setLoading(false);
      }
    },
    [loadInbox, scrollToBottom]
  );

  // Initial HTTP sync when modal opens
  useEffect(() => {
    if (!open || !user) return;
    setError('');
    if (status.isFounder) {
      void loadInbox();
      if (selectedThreadId) {
        void loadFounderThread(selectedThreadId);
      }
    } else {
      void loadMyThread();
    }
  }, [open, user?.id, status.isFounder]);

  // Real-time WebSocket connection with token auth & exponential backoff reconnect
  useEffect(() => {
    if (!open || !user) return;
    const token = getAuthToken();
    if (!token) return;

    let closedByEffect = false;

    const connect = () => {
      if (closedByEffect) return;
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws/founder-chat`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        ws.send(JSON.stringify({ type: 'auth', token }));
      };

      ws.onmessage = (event) => {
        let data: Record<string, unknown>;
        try {
          data = JSON.parse(String(event.data)) as Record<string, unknown>;
        } catch {
          return;
        }

        if (data.type === 'auth:ok') {
          retryCountRef.current = 0;
          setWsConnected(true);
          if (typeof data.unreadCount === 'number') {
            onStatusUpdated({
              isFounder: Boolean(data.isFounder),
              unreadCount: data.unreadCount,
            });
          }
          return;
        }

        if (data.type === 'chat:message' && data.message) {
          const msg = data.message as FounderChatMessage;
          const activeThread = isFounder ? selectedThreadIdRef.current : user.id;
          if (msg.threadUserId === activeThread) {
            setMessages((prev) => mergeUniqueMessages(prev, msg));
            scrollToBottom();
            // Auto mark read if currently viewing the thread
            if (isFounder && msg.senderRole === 'student') {
              ws.send(JSON.stringify({ type: 'chat:read', threadUserId: msg.threadUserId }));
            } else if (!isFounder && msg.senderRole === 'founder') {
              ws.send(JSON.stringify({ type: 'chat:read' }));
            }
          }
          if (isFounder) {
            void loadInbox();
          } else {
            void refreshStatus();
          }
          return;
        }

        if (data.type === 'chat:read') {
          const reader = data.reader as 'founder' | 'student' | undefined;
          const targetId = data.threadUserId as string | undefined;
          const activeThread = isFounder ? selectedThreadIdRef.current : user.id;
          if (targetId === activeThread && reader) {
            setMessages((prev) =>
              prev.map((m) =>
                reader === 'founder' && m.senderRole === 'student'
                  ? { ...m, readByFounder: true }
                  : reader === 'student' && m.senderRole === 'founder'
                    ? { ...m, readByStudent: true }
                    : m
              )
            );
          }
          if (isFounder) {
            void loadInbox();
          }
          return;
        }

        if (data.type === 'chat:threads_updated' && isFounder) {
          void loadInbox();
          return;
        }

        if (data.type === 'chat:error' && typeof data.error === 'string') {
          setError(data.error);
        }
      };

      ws.onclose = () => {
        setWsConnected(false);
        wsRef.current = null;
        if (closedByEffect) return;
        const delay = Math.min(1000 * 2 ** retryCountRef.current, 15000);
        retryCountRef.current += 1;
        reconnectTimerRef.current = window.setTimeout(connect, delay);
      };

      ws.onerror = () => {
        setWsConnected(false);
      };
    };

    connect();

    return () => {
      closedByEffect = true;
      setWsConnected(false);
      if (reconnectTimerRef.current !== null) {
        window.clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [open, user?.id, isFounder]);

  // Keep ESC key closing modal smoothly
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSelectThread = (threadUserId: string) => {
    setSelectedThreadId(threadUserId);
    void loadFounderThread(threadUserId);
  };

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || sending || !user) return;
    if (isFounder && !selectedThreadId) return;

    setSending(true);
    setError('');
    const clientMsgId = makeClientMsgId();

    try {
      const ws = wsRef.current;
      if (ws && ws.readyState === WebSocket.OPEN && wsConnected) {
        ws.send(
          JSON.stringify({
            type: 'chat:send',
            threadUserId: isFounder ? selectedThreadId : undefined,
            body: text,
            clientMsgId,
          })
        );
        setDraft('');
      } else {
        // Resilient REST fallback if WebSocket is temporarily reconnecting
        const endpoint = isFounder
          ? `/api/founder-chat/threads/${encodeURIComponent(selectedThreadId!)}/messages`
          : '/api/founder-chat/my-thread/messages';
        const res = await apiRequest<{ message: FounderChatMessage }>(endpoint, {
          method: 'POST',
          body: { body: text, clientMsgId },
        });
        setMessages((prev) => mergeUniqueMessages(prev, res.message));
        setDraft('');
        scrollToBottom();
        if (isFounder) {
          await loadInbox();
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xabarni yuborib boʻlmadi.');
    } finally {
      setSending(false);
    }
  };

  const filteredThreads = useMemo(() => {
    const q = threadSearch.trim().toLowerCase();
    if (!q) return threads;
    return threads.filter(
      (t) =>
        t.studentName.toLowerCase().includes(q) ||
        t.studentEmail.toLowerCase().includes(q) ||
        t.lastMessage.toLowerCase().includes(q)
    );
  }, [threads, threadSearch]);

  const activeThreadMeta = useMemo(
    () => threads.find((t) => t.threadUserId === selectedThreadId) || null,
    [threads, selectedThreadId]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2C221E]/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Asoschi bilan bogʻlanish chati"
    >
      <div className="relative w-full max-w-3xl h-[82vh] max-h-[680px] clay-frame rounded-[32px] overflow-hidden flex flex-col">
        <div className="w-full h-full bg-[#FBF8F5] rounded-[24px] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#ECE4DC] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#F3DDD4] text-[#A96857] flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-semibold text-[#2C221E] leading-tight truncate">
                {isFounder ? 'Asoschi murojaatlar qutisi' : 'Asoschi bilan bogʻlanish'}
              </h2>
              <p className="text-xs text-[#6B5E56] truncate">
                {isFounder
                  ? 'Barcha kelib tushgan murojaatlar'
                  : 'Dilnoza Sabirova — Akademiya asoschisi'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="p-2 rounded-full text-[#6B5E56] hover:bg-[#ECE4DC]/70 hover:text-[#2C221E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Guest State */}
        {!user && (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-12">
            <div className="w-14 h-14 rounded-2xl bg-[#F3DDD4] text-[#A96857] flex items-center justify-center mb-5">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#2C221E] mb-2">
              Shaxsiy murojaat uchun tizimga kiring
            </h3>
            <p className="text-sm text-[#6B5E56] max-w-md leading-relaxed mb-6">
              Sizning barcha savol va takliflaringiz faqat akademiya asoschisi —{' '}
              <strong className="text-[#2C221E]">Dilnoza Sabirova</strong> hisobiga maxfiy
              tarzda yuboriladi.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequireAuth();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C47F6D] rounded-full hover:bg-[#A96857] transition-colors cursor-pointer"
            >
              Kirish / Roʻyxatdan oʻtish
            </button>
          </div>
        )}

        {/* Authenticated Content */}
        {user && (
          <div className="flex-1 min-h-0 flex">
            {/* Founder Left Sidebar: Threads */}
            {isFounder && (
              <aside
                className={`${
                  selectedThreadId ? 'hidden sm:flex' : 'flex'
                } w-full sm:w-72 shrink-0 border-r border-[#ECE4DC] bg-white flex-col min-h-0`}
              >
                <div className="p-3 border-b border-[#ECE4DC]">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#8C7F76] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={threadSearch}
                      onChange={(e) => setThreadSearch(e.target.value)}
                      placeholder="Talaba qidirish..."
                      className="w-full pl-9 pr-3 py-2 text-xs bg-[#FBF8F5] border border-[#E5D8CB] rounded-xl focus:outline-none focus:border-[#C47F6D]"
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto divide-y divide-[#F3ECE5]">
                  {filteredThreads.length === 0 ? (
                    <div className="px-4 py-10 text-center text-xs text-[#8C7F76]">
                      Hozircha yangi murojaatlar yoʻq.
                    </div>
                  ) : (
                    filteredThreads.map((t) => {
                      const active = t.threadUserId === selectedThreadId;
                      return (
                        <button
                          type="button"
                          key={t.threadUserId}
                          onClick={() => handleSelectThread(t.threadUserId)}
                          className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer ${
                            active ? 'bg-[#F6E5DE]/65' : 'hover:bg-[#FBF8F5]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <p className="text-sm font-semibold text-[#2C221E] truncate">
                              {t.studentName}
                            </p>
                            <span className="text-[11px] text-[#8C7F76] shrink-0 tabular-nums">
                              {formatDateLabel(t.lastMessageAt)}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#8C7F76] truncate mb-1">
                            {t.studentEmail}
                          </p>
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs text-[#564B44] truncate">
                              {t.lastSenderRole === 'founder' ? 'Siz: ' : ''}
                              {t.lastMessage}
                            </p>
                            {t.unreadCount > 0 && (
                              <span className="px-1.5 py-0.5 text-[10px] font-bold text-white bg-[#C47F6D] rounded-full shrink-0 tabular-nums">
                                {t.unreadCount}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>
            )}

            {/* Right Pane: Active Conversation */}
            <section
              className={`${
                isFounder && !selectedThreadId ? 'hidden sm:flex' : 'flex'
              } flex-1 min-w-0 flex-col bg-[#FBF8F5] min-h-0`}
            >
              {/* Founder Selected Thread Bar */}
              {isFounder && selectedThreadId && (
                <div className="px-4 py-2.5 bg-white/80 border-b border-[#ECE4DC] flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedThreadId(null)}
                    className="sm:hidden p-1.5 rounded-lg text-[#6B5E56] hover:bg-[#ECE4DC]/70 cursor-pointer"
                    aria-label="Orqaga"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <UserCheck className="w-4 h-4 text-[#727760] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#2C221E] truncate">
                      {activeThreadMeta?.studentName || 'Talaba'}
                    </p>
                    <p className="text-[11px] text-[#7D7067] truncate">
                      {activeThreadMeta?.studentEmail || ''}
                    </p>
                  </div>
                </div>
              )}

              {/* Founder Empty Selection */}
              {isFounder && !selectedThreadId ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-12">
                  <div className="w-12 h-12 rounded-2xl bg-[#E5E6DC] text-[#5C614B] flex items-center justify-center mb-4">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-semibold text-[#2C221E] mb-1">
                    Talaba suhbatini tanlang
                  </p>
                  <p className="text-xs text-[#7D7067] max-w-xs">
                    Chap tomondagi roʻyxatdan talabani tanlab, uning murojaatiga bevosita javob bering.
                  </p>
                </div>
              ) : (
                <>
                  {/* Notice Banner */}
                  {!isFounder && (
                    <div className="px-4 py-2 bg-[#F3DDD4]/45 border-b border-[#E5D8CB] text-[11px] text-[#6A5349] shrink-0">
                      Bu yopiq chat faqat akademiya asoschisi bilan bogʻlanish uchun. Xabarlaringizni faqat siz va asoschi koʻradi.
                    </div>
                  )}

                  {/* Messages Feed */}
                  <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                    {error && (
                      <div className="px-3.5 py-2.5 text-xs text-[#944237] bg-[#B85C4F]/10 border border-[#B85C4F]/20 rounded-xl">
                        {error}
                      </div>
                    )}

                    {loading ? (
                      <p className="text-xs text-[#8C7F76] text-center py-8">Yuklanmoqda...</p>
                    ) : messages.length === 0 ? (
                      <div className="text-center py-12 px-4">
                        <p className="text-sm font-medium text-[#2C221E] mb-1">
                          Suhbatni boshlang
                        </p>
                        <p className="text-xs text-[#7D7067] max-w-sm mx-auto leading-relaxed">
                          Darslar, sertifikatlar, hamkorlik yoki platforma boʻyicha istalgan savolingizni yozib qoldiring.
                        </p>
                      </div>
                    ) : (
                      messages.map((msg) => {
                        const isMine = isFounder
                          ? msg.senderRole === 'founder'
                          : msg.senderRole === 'student';
                        const isRead = isFounder ? msg.readByStudent : msg.readByFounder;
                        return (
                          <div
                            key={msg.id}
                            className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                          >
                            {!isMine && (
                              <span className="text-[11px] font-medium text-[#7D7067] mb-1 px-1">
                                {msg.senderName}
                              </span>
                            )}
                            <div
                              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                                isMine
                                  ? 'bg-[#4D4B3B] text-white rounded-br-sm'
                                  : 'bg-white text-[#2C221E] border border-[#E8DFD6] rounded-bl-sm'
                              }`}
                            >
                              {msg.body}
                            </div>
                            <div className="flex items-center gap-1 mt-1 px-1 text-[10px] text-[#8C7F76] tabular-nums">
                              <span>{formatTime(msg.createdAt)}</span>
                              {isMine &&
                                (isRead ? (
                                  <CheckCheck className="w-3 h-3 text-[#727760]" />
                                ) : (
                                  <Check className="w-3 h-3 text-[#A0948B]" />
                                ))}
                            </div>
                          </div>
                        );
                      })
                    )}
                    <div ref={scrollEndRef} />
                  </div>

                  {/* Composer */}
                  <form
                    onSubmit={handleSend}
                    className="p-3 sm:p-4 bg-white border-t border-[#ECE4DC] flex items-end gap-2 shrink-0"
                  >
                    <textarea
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          void handleSend(e);
                        }
                      }}
                      rows={1}
                      maxLength={MAX_LEN}
                      placeholder={
                        isFounder ? 'Talabaga javob yozing...' : 'Xabaringizni yozing...'
                      }
                      className="flex-1 resize-none max-h-28 px-4 py-2.5 text-sm bg-[#FBF8F5] border border-[#E0D4C8] rounded-xl focus:outline-none focus:border-[#C47F6D]"
                    />
                    <button
                      type="submit"
                      disabled={!draft.trim() || sending}
                      aria-label="Yuborish"
                      className="h-10 w-10 shrink-0 rounded-xl bg-[#C47F6D] text-white flex items-center justify-center hover:bg-[#A96857] disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </section>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
