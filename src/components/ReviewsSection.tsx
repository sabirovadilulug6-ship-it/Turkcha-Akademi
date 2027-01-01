import { Loader2, LogIn, MessageSquareQuote, Send, Star, Trash2, Users } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { useLanguage } from '../lib/i18n';
import type { ReviewsSummaryResponse, UserProfile } from '../types/academy';

interface ReviewsSectionProps {
  user?: UserProfile | null;
  onOpenAuth: (mode: 'login' | 'register' | 'admin') => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TA';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] || ''}${parts[parts.length - 1]![0] || ''}`.toUpperCase();
}

export function ReviewsSection({ user, onOpenAuth }: ReviewsSectionProps) {
  const { t, dateLocale } = useLanguage();
  const [data, setData] = useState<ReviewsSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const ownReview = useMemo(
    () => data?.reviews.find((r) => r.isOwn) || null,
    [data]
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError('');
    apiRequest<ReviewsSummaryResponse>('/api/reviews')
      .then((res) => {
        if (!active) return;
        setData(res);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : t.reviews.loadError);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user?.id, t.reviews.loadError]);

  useEffect(() => {
    if (ownReview) {
      setRating(ownReview.rating);
      setComment(ownReview.comment);
    } else if (!user) {
      setRating(5);
      setComment('');
    }
  }, [ownReview, user]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (!user) {
      onOpenAuth('login');
      return;
    }
    if (rating < 1 || rating > 5) {
      setFeedback({ type: 'error', text: t.reviews.ratingRequiredError });
      return;
    }
    const trimmed = comment.trim();
    if (trimmed.length < 5) {
      setFeedback({ type: 'error', text: t.reviews.minLengthError });
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest<{ summary: ReviewsSummaryResponse }>('/api/reviews', {
        method: 'POST',
        body: { rating, comment: trimmed },
      });
      setData(res.summary);
      setFeedback({ type: 'success', text: t.reviews.savedToast });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : t.reviews.loadError,
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteOwn() {
    if (!ownReview) return;
    setFeedback(null);
    setDeleting(true);
    try {
      const res = await apiRequest<{ summary: ReviewsSummaryResponse }>(
        `/api/reviews/${encodeURIComponent(ownReview.id)}`,
        { method: 'DELETE' }
      );
      setData(res.summary);
      setRating(5);
      setComment('');
      setFeedback({ type: 'success', text: t.reviews.deletedToast });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : t.reviews.loadError,
      });
    } finally {
      setDeleting(false);
    }
  }

  const studentCount = data?.studentCount ?? 0;
  const totalReviews = data?.totalReviews ?? 0;
  const averageRating = data?.averageRating ?? 0;
  const activeStars = hoverRating || rating;
  const activeHint =
    activeStars >= 1 && activeStars <= 5 ? t.reviews.starsHint[activeStars - 1] : '';

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(dateLocale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#6B5E56]">
            {t.reviews.kicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2C221E] leading-tight">
            {t.reviews.title}
          </h2>
          <p className="text-sm text-[#6B5E56] max-w-[60ch]">{t.reviews.subtitle}</p>
        </div>

        {/* Highlighted KPI Strip: Student Count + Avg Rating + Total Reviews */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full md:w-auto">
          <div className="corp-shadow-card rounded-2xl px-3.5 py-3.5 sm:px-5 sm:py-4 text-center">
            <div className="inline-flex items-center justify-center gap-1.5 text-[#526071] text-[11px] font-semibold">
              <Users className="w-3.5 h-3.5 theme-accent-icon shrink-0" />
              <span className="truncate">{t.reviews.studentsCountLabel}</span>
            </div>
            <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tabular-nums">
              {loading ? '—' : studentCount.toLocaleString(dateLocale)}
            </p>
          </div>

          <div className="corp-shadow-card rounded-2xl px-3.5 py-3.5 sm:px-5 sm:py-4 text-center">
            <div className="inline-flex items-center justify-center gap-1 text-[#526071] text-[11px] font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
              <span className="truncate">{t.reviews.averageRatingLabel}</span>
            </div>
            <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tabular-nums">
              {loading ? '—' : totalReviews > 0 ? averageRating.toFixed(1) : '0.0'}
              <span className="text-xs font-sans font-normal text-[#64748B] ml-1">/ 5</span>
            </p>
          </div>

          <div className="corp-shadow-card rounded-2xl px-3.5 py-3.5 sm:px-5 sm:py-4 text-center">
            <div className="inline-flex items-center justify-center gap-1.5 text-[#526071] text-[11px] font-semibold">
              <MessageSquareQuote className="w-3.5 h-3.5 theme-accent-icon shrink-0" />
              <span className="truncate">{t.reviews.totalReviewsLabel}</span>
            </div>
            <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tabular-nums">
              {loading ? '—' : totalReviews.toLocaleString(dateLocale)}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 5-Star Breakdown + Interactive Rating Form */}
        <div className="lg:col-span-5 space-y-5">
          {/* 5-Star Distribution Card */}
          <div className="corp-gradient-card text-white rounded-2xl p-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15">
              <div>
                <p className="font-display text-4xl font-extrabold text-white tabular-nums leading-none">
                  {totalReviews > 0 ? averageRating.toFixed(1) : '0.0'}
                </p>
                <p className="text-xs editorial-muted-text mt-1.5">
                  {t.reviews.outOfFive} · {totalReviews} {t.reviews.totalReviewsLabel.toLowerCase()}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      totalReviews > 0 && star <= Math.round(averageRating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {([5, 4, 3, 2, 1] as const).map((star) => {
                const count = data?.distribution[star] ?? 0;
                const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
                return (
                  <div key={star} className="flex items-center gap-2.5 text-xs">
                    <span className="w-7 flex items-center gap-1 font-medium editorial-on-dark tabular-nums shrink-0">
                      {star}
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="w-9 text-right editorial-muted-text tabular-nums shrink-0">
                      {percent}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Review Form */}
          <div className="corp-shadow-card rounded-2xl p-6">
            <h3 className="font-display text-lg font-extrabold text-[#0F172A] mb-3">
              {ownReview ? t.reviews.formTitleEdit : t.reviews.formTitleNew}
            </h3>

            {!user ? (
              <div className="space-y-4">
                <p className="text-sm text-[#526071] leading-relaxed">{t.reviews.guestPrompt}</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-6 h-6 fill-amber-300/60 text-amber-400/70" />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="corp-pill-btn inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-bold cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{t.reviews.guestLoginBtn}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-[#4E423B]">
                      {t.reviews.ratingLabel}
                    </span>
                    <span className="text-xs font-semibold text-amber-700">{activeHint}</span>
                  </div>
                  <div
                    className="flex items-center gap-1.5"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const filled = star <= activeStars;
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onClick={() => setRating(star)}
                          aria-label={`${star} / 5`}
                          className="p-1 rounded-lg transition-transform hover:scale-110 focus:outline-none cursor-pointer"
                        >
                          <Star
                            className={`w-7 h-7 transition-colors ${
                              filled
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-[#CFC5BC] hover:text-amber-400'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="student-review-comment"
                      className="text-xs font-medium text-[#4E423B]"
                    >
                      {t.reviews.commentLabel}
                    </label>
                    <span className="text-[11px] text-[#8C7F76] tabular-nums">
                      {comment.length} / 800
                    </span>
                  </div>
                  <textarea
                    id="student-review-comment"
                    rows={3}
                    maxLength={800}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t.reviews.commentPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9CFC5] rounded-[6px] text-[#2C221E] placeholder:text-[#9A8D84] focus:border-[#7A1216] focus:outline-none resize-none"
                  />
                </div>

                {feedback && (
                  <p
                    role="status"
                    className={`text-xs font-medium px-3 py-2 rounded-[6px] border ${
                      feedback.type === 'success'
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                        : 'bg-[#B85C4F]/10 text-[#944237] border-[#B85C4F]/25'
                    }`}
                  >
                    {feedback.text}
                  </p>
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="submit"
                    disabled={submitting || deleting}
                    className="brand-accent-bg flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-[6px] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>
                      {submitting
                        ? t.reviews.submittingBtn
                        : ownReview
                          ? t.reviews.updateBtn
                          : t.reviews.submitBtn}
                    </span>
                  </button>

                  {ownReview && (
                    <button
                      type="button"
                      onClick={handleDeleteOwn}
                      disabled={deleting || submitting}
                      aria-label={t.reviews.deleteBtn}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 text-xs font-semibold text-[#944237] bg-[#B85C4F]/10 hover:bg-[#B85C4F]/20 border border-[#B85C4F]/20 rounded-[6px] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {deleting ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                      <span className="hidden sm:inline">
                        {deleting ? t.reviews.deletingBtn : t.reviews.deleteBtn}
                      </span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Student Reviews Grid */}
        <div className="lg:col-span-7">
          {loading ? (
            <div className="bg-white border border-[#E5DFDC] rounded-[10px] p-10 flex items-center justify-center gap-2 text-sm text-[#6B5E56]">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>...</span>
            </div>
          ) : loadError ? (
            <div className="bg-white border border-[#E5DFDC] rounded-[10px] p-6 text-sm text-[#944237]">{loadError}</div>
          ) : !data || data.reviews.length === 0 ? (
            <div className="bg-white border border-[#E5DFDC] rounded-[10px] p-8 sm:p-12 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-[8px] bg-[#F7F5F4] border border-[#E5DFDC] flex items-center justify-center">
                <MessageSquareQuote className="w-6 h-6 text-[#7D7067]" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#2C221E]">
                {t.reviews.emptyTitle}
              </h3>
              <p className="text-sm text-[#6B5E56] max-w-sm mx-auto leading-relaxed">
                {t.reviews.emptyDesc}
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {data.reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-white border border-[#E5DFDC] rounded-[10px] p-5 flex flex-col justify-between gap-3.5"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-full brand-deep-bar text-white flex items-center justify-center text-xs font-semibold shrink-0">
                          {getInitials(rev.authorName)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#2C221E] truncate">
                            {rev.authorName}
                          </p>
                          <div className="flex items-center gap-1.5 text-[11px] text-[#7D7067]">
                            <span className="font-semibold text-[#4E423B]">{rev.levelCode}</span>
                            <span>·</span>
                            <span className="tabular-nums">{formatDate(rev.updatedAt)}</span>
                          </div>
                        </div>
                      </div>
                      {rev.isOwn && (
                        <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-[4px] bg-[#F7F5F4] text-[#4E423B] border border-[#E5DFDC] shrink-0">
                          {t.reviews.ownBadge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-0.5" aria-label={`${rev.rating} / 5`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= rev.rating
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-[#DDD4CC]'
                          }`}
                        />
                      ))}
                    </div>

                    <p className="text-sm text-[#4E423B] leading-relaxed break-words whitespace-pre-line">
                      {rev.comment}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
