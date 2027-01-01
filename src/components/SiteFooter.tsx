import { ArrowRight, Instagram, Phone, Send, UserCheck } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { useLanguage } from '../lib/i18n';
import { BRAND_LOGO } from '../lib/images';
import type { LevelCode, LevelInfo, ReviewsSummaryResponse } from '../types/academy';
import type { AuthMode } from './AuthModal';
import type { AppView } from './Navbar';
import { Reveal } from './Reveal';

interface SiteFooterProps {
  levels: LevelInfo[];
  onNavigate: (view: AppView) => void;
  onSelectLevel: (level: LevelCode) => void;
  onOpenAuth: (mode: AuthMode) => void;
  onVerifyWithId: (certId: string) => void;
  onOpenFounderChat: () => void;
  studentCountOverride?: number;
}

export function SiteFooter({
  levels,
  onNavigate,
  onSelectLevel,
  onOpenAuth,
  onVerifyWithId,
  onOpenFounderChat,
  studentCountOverride,
}: SiteFooterProps) {
  const { t, dateLocale } = useLanguage();
  const [footerCertId, setFooterCertId] = useState('');
  const [studentCount, setStudentCount] = useState<number>(studentCountOverride ?? 0);

  useEffect(() => {
    if (typeof studentCountOverride === 'number' && studentCountOverride > 0) {
      setStudentCount(studentCountOverride);
      return;
    }
    let active = true;
    apiRequest<ReviewsSummaryResponse>('/api/reviews')
      .then((res) => {
        if (active && typeof res.studentCount === 'number') {
          setStudentCount(res.studentCount);
        }
      })
      .catch(() => {
        // leave existing count on error
      });
    return () => {
      active = false;
    };
  }, [studentCountOverride]);

  const handleFooterVerify = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = footerCertId.trim();
    if (cleaned) {
      onVerifyWithId(cleaned);
      setFooterCertId('');
    } else {
      onNavigate('verify');
    }
  };

  return (
    <footer className="site-footer mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Col 1: Brand Emblem + Social */}
          <div className="lg:col-span-3 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <img
                src={BRAND_LOGO}
                alt="Türkçe Akademi"
                referrerPolicy="no-referrer"
                className="w-10 h-10 object-contain rounded-full bg-white p-0.5 shrink-0"
              />
              <div className="leading-tight">
                <p className="font-display text-lg font-bold tracking-[0.04em] text-white uppercase">
                  Türkçe
                </p>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-white/80 uppercase">
                  Akademi
                </p>
              </div>
            </button>
            <p className="text-xs text-white/80 leading-relaxed max-w-[28ch]">
              {t.home.footerAuthor}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://instagram.com/turkdilimultilevelkitaplari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white brand-accent-text flex items-center justify-center hover:bg-white/90 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://t.me/turkdili_multilevel"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="w-8 h-8 rounded-full bg-white brand-accent-text flex items-center justify-center hover:bg-white/90 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white">
              {t.nav.home}
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <button type="button" onClick={() => onNavigate('curriculum')} className="hover:text-white cursor-pointer">
                  {t.nav.curriculum}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('exams')} className="hover:text-white cursor-pointer">
                  {t.nav.exams}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('verify')} className="hover:text-white cursor-pointer">
                  {t.nav.verify}
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenFounderChat} className="hover:text-white cursor-pointer">
                  {t.nav.founderContact}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenAuth('admin')} className="hover:text-white cursor-pointer">
                  {t.nav.adminPanel}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Levels A1–C1 */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white">
              {t.home.levelsKicker}
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              {levels.map((lvl) => (
                <li key={lvl.code}>
                  <button
                    type="button"
                    onClick={() => onSelectLevel(lvl.code)}
                    className="hover:text-white cursor-pointer text-left"
                  >
                    {lvl.code} — {t.levelTitles[lvl.code] || lvl.titleUz}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white">
              {t.nav.founderContact}
            </h3>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li>
                <a href="tel:+998940885524" className="inline-flex items-center gap-2 hover:text-white tabular-nums">
                  <Phone className="w-3.5 h-3.5 shrink-0 text-white/70" />
                  <span>+998 94 088 55 24</span>
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/turkdili_multilevel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Send className="w-3.5 h-3.5 shrink-0 text-white/70" />
                  <span>@turkdili_multilevel</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/turkdilimultilevelkitaplari"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Instagram className="w-3.5 h-3.5 shrink-0 text-white/70" />
                  <span>@turkdilimultilevelkitaplari</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Direct Certificate Verification Lookup */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white">
              {t.nav.verify}
            </h3>
            <p className="text-xs text-white/80 leading-relaxed">
              {t.verify.desc}
            </p>
            <form onSubmit={handleFooterVerify} className="flex items-stretch">
              <input
                type="text"
                value={footerCertId}
                onChange={(e) => setFooterCertId(e.target.value)}
                placeholder="TA-A1-XXXXXX"
                aria-label={t.verify.placeholder}
                className="flex-1 min-w-0 px-3.5 py-2.5 text-xs bg-white text-[#0F172A] placeholder:text-[#64748B] rounded-l-full focus:outline-none"
              />
              <button
                type="submit"
                aria-label={t.verify.submit}
                className="px-4 brand-accent-bg text-white rounded-r-full transition-colors flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center gap-2 text-[11px] text-white/70 pt-1">
              <UserCheck className="w-3.5 h-3.5 shrink-0" />
              <span>
                {t.reviews.studentsCountLabel}: {studentCount.toLocaleString(dateLocale)}
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="brand-darker-bar border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-white/75">
          <p>© {new Date().getFullYear()} {t.home.footerRights}</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => onNavigate('verify')} className="hover:text-white cursor-pointer">
              {t.nav.verify}
            </button>
            <span aria-hidden="true">|</span>
            <button type="button" onClick={onOpenFounderChat} className="hover:text-white cursor-pointer">
              {t.nav.founderContact}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
