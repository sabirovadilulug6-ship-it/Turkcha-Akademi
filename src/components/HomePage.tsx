import { ArrowRight, Award, BookOpen, Headphones, MessageSquare, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE, LEVEL_IMAGES } from '../lib/images';
import type { LevelCode, LevelInfo } from '../types/academy';
import type { AppView } from './Navbar';

interface HomePageProps {
  levels: LevelInfo[];
  onStartLearning: () => void;
  onSelectLevel: (level: LevelCode) => void;
  onNavigate: (view: AppView) => void;
  onOpenAuth: (mode: 'login' | 'register' | 'admin') => void;
}

export function HomePage({
  levels,
  onStartLearning,
  onSelectLevel,
  onNavigate,
  onOpenAuth,
}: HomePageProps) {
  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero Section — Balanced 2-Column Editorial Split */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wider text-[#C9A23F] mb-5">
                Xalqaro turk tili akademiyasi · Dilnoza Sabirova loyihasi
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.12] tracking-tight text-white mb-6">
                Turk tilini A1 dan C1 gacha tizimli va ishonch bilan oʻrganing
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mb-9">
                Oʻzbekcha tushuntirishlarga ega 50 ta mukammal dars, jonli audio talaffuz, shaxsiy AI turk tili oʻqituvchisi, 5 ta final imtihon va QR-kod bilan tasdiqlanadigan 6 ta rasmiy PDF sertifikat.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={onStartLearning}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#C8102E] rounded-lg hover:bg-[#A00C24] transition-colors cursor-pointer"
                >
                  Oʻrganishni boshlash
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('curriculum')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  50 ta dars dasturi
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden bg-[#132D52]">
                <img
                  src={HERO_IMAGE}
                  alt="Istanbul Boʻgʻoziga qaragan zamonaviy universitet kutubxonasi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071529]/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <p className="text-sm font-medium text-white">
                    A1 · A2 · B1 · B2 · C1 akademik yoʻl
                  </p>
                  <p className="font-mono text-xs text-[#E8CF8A] tabular-nums shrink-0">
                    50 DARS · 6 SERTIFIKAT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Academy Facts Strip below Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">50</p>
              <p className="text-sm text-slate-600 mt-1">Toʻliq A1–C1 darslar (har darajada 10 ta)</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">5</p>
              <p className="text-sm text-slate-600 mt-1">Serverda baholanuvchi final imtihonlar</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">6</p>
              <p className="text-sm text-slate-600 mt-1">QR-kodli PDF sertifikatlar (5 daraja + umumiy)</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">24/7</p>
              <p className="text-sm text-slate-600 mt-1">Oʻzbekcha tushuntiruvchi AI turk tili ustozi</p>
            </div>
          </div>
        </div>
      </section>

      {/* Five Levels Showcase (A1-C1) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#C8102E] mb-2">Oʻquv dasturi tuzilmasi</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
              Besh bosqichli akademik yoʻnalish
            </h2>
          </div>
          <button
            onClick={() => onNavigate('curriculum')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E] transition-colors shrink-0 cursor-pointer"
          >
            Barcha darslarni koʻrish
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {levels.map((level) => (
            <button
              key={level.code}
              onClick={() => onSelectLevel(level.code)}
              className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#0B1F3A]/40 transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  src={LEVEL_IMAGES[level.code]}
                  alt={`${level.code} — ${level.titleUz}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-slate-500 mb-2 tabular-nums">
                  {level.code} <span aria-hidden="true">·</span> {level.totalLessons} ta dars <span aria-hidden="true">·</span> Imtihon: {level.examPassScore}%
                </p>
                <h3 className="font-display text-xl font-semibold text-[#0B1F3A] mb-1">
                  {level.titleUz}
                </h3>
                <p className="text-xs font-medium text-[#9E7311] mb-3">{level.titleTr}</p>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">
                  {level.descriptionUz}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-medium text-[#0B1F3A] group-hover:text-[#C8102E] transition-colors">
                  <span>Darajani ochish</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          ))}

          {/* 6th Card: Master A1-C1 Certificate */}
          <button
            onClick={() => onNavigate('exams')}
            className="text-left bg-[#0B1F3A] text-white rounded-xl p-8 flex flex-col justify-between hover:bg-[#132D52] transition-colors cursor-pointer"
          >
            <div>
              <p className="text-xs text-[#C9A23F] mb-3">A1–C1 · Yakuniy bosqich</p>
              <h3 className="font-display text-2xl font-semibold text-white mb-3">
                Umumiy Mukammallik Sertifikati
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Barcha 5 ta daraja final imtihonlaridan muvaffaqiyatli oʻting va 6-chi umumiy A1–C1 QR-kodli rasmiy PDF sertifikatini avtomatik oling.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/15 flex items-center justify-between text-sm font-medium text-[#E8CF8A]">
              <span>Imtihonlar boʻlimiga oʻtish</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </section>

      {/* Methodology & Platform Features */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium text-[#C8102E] mb-2">Taʼlim metodikasi</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
              Zamonaviy til oʻrganish uchun yagona ekotizim
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <BookOpen className="w-5 h-5 text-[#C8102E]" />
              <h3 className="text-base font-semibold text-[#0B1F3A]">
                Oʻzbekcha tushuntirilgan darslar
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Har bir grammatik qoida, qiyosiy jadval va jonli dialog oʻzbek tilida sodda va aniq yoritiladi.
              </p>
            </div>
            <div className="space-y-3">
              <Headphones className="w-5 h-5 text-[#C8102E]" />
              <h3 className="text-base font-semibold text-[#0B1F3A]">
                Audio talaffuz va tinglash
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Soʻzlar, dialoglar va tinglab tushunish matnlari uchun ravon turkcha audio tinglash imkoniyati.
              </p>
            </div>
            <div className="space-y-3">
              <MessageSquare className="w-5 h-5 text-[#C8102E]" />
              <h3 className="text-base font-semibold text-[#0B1F3A]">
                AI turk tili oʻqituvchisi
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                50 ta dars dasturini toʻliq biladigan shaxsiy ustoz xatolaringizni tuzatadi va darajangizga moslashadi.
              </p>
            </div>
            <div className="space-y-3">
              <ShieldCheck className="w-5 h-5 text-[#C8102E]" />
              <h3 className="text-base font-semibold text-[#0B1F3A]">
                QR-kodli PDF sertifikatlar
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Noyob raqam va raqamli imzo bilan himoyalangan sertifikatlarni istalgan kishi onlayn tekshira oladi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Teacher & Certificate Preview Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#9E7311] mb-3">Shaxsiy murabbiy</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-4">
                Har bir savolingizga darajangizga mos javob beruvchi AI Ustoz
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                Unlilar uygʻunligi, murakkab sifatdoshlar yoki ish xati yozish boʻyicha savol bering — AI oʻqituvchi turkcha misol, oʻzbekcha tarjima va qisqa amaliy mashq bilan javob qaytaradi.
              </p>
            </div>
            <button
              onClick={() => onNavigate('ai-tutor')}
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] transition-colors cursor-pointer"
            >
              AI Ustoz bilan suhbatlashish
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#C8102E] mb-3">
                <Award className="w-4 h-4" />
                <span>Sertifikat haqiqiyligini tekshirish</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-4">
                Har bir bitiruv hujjati noyob ID va QR-kod bilan tasdiqlanadi
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                Ish beruvchilar va taʼlim muassasalari sertifikat raqami (masalan: TA-A1-XXXXXX) yoki QR-kod orqali hujjatning rasmiy holatini bir soniyada tekshirishlari mumkin.
              </p>
            </div>
            <button
              onClick={() => onNavigate('verify')}
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:border-[#0B1F3A] transition-colors cursor-pointer"
            >
              Sertifikat tekshirish sahifasi
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#071529] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between gap-8 pb-8 border-b border-white/10">
            <div>
              <p className="font-display text-xl font-bold text-white mb-2">TÜRKÇE AKADEMİ</p>
              <p className="text-sm text-slate-400 max-w-sm">
                Oʻzbek tilida soʻzlashuvchilar uchun yaratilgan zamonaviy A1–C1 turk tili akademiyasi.
              </p>
              <p className="text-xs text-[#C9A23F] mt-3">Loyiha egasi: Dilnoza Sabirova</p>
            </div>
            <div className="flex flex-wrap gap-8 text-sm">
              <button onClick={() => onNavigate('curriculum')} className="hover:text-white transition-colors cursor-pointer">
                Darslar
              </button>
              <button onClick={() => onNavigate('ai-tutor')} className="hover:text-white transition-colors cursor-pointer">
                AI Ustoz
              </button>
              <button onClick={() => onNavigate('exams')} className="hover:text-white transition-colors cursor-pointer">
                Imtihonlar
              </button>
              <button onClick={() => onNavigate('verify')} className="hover:text-white transition-colors cursor-pointer">
                Sertifikat tekshirish
              </button>
              <button onClick={() => onOpenAuth('admin')} className="hover:text-white transition-colors cursor-pointer">
                Admin panel
              </button>
            </div>
          </div>
          <p className="pt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} TÜRKÇE AKADEMİ · Dilnoza Sabirova. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </footer>
    </div>
  );
}
