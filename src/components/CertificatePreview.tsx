import { useEffect, useId, useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { CERT_PREVIEW_I18N } from '../lib/app-ui-i18n';
import { generateCertificateQrDataUrl } from '../lib/pdfCertificate';
import type { CertificateRecord } from '../types/academy';

interface CertificatePreviewProps {
  certificate: CertificateRecord;
  compact?: boolean;
}

export function CertificatePreview({ certificate, compact = false }: CertificatePreviewProps) {
  const { lang, dateLocale } = useLanguage();
  const cp = CERT_PREVIEW_I18N[lang];
  const [qrUrl, setQrUrl] = useState<string>('');
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    let active = true;
    generateCertificateQrDataUrl(certificate.id)
      .then((url) => {
        if (active) setQrUrl(url);
      })
      .catch(() => {
        if (active) setQrUrl('');
      });
    return () => {
      active = false;
    };
  }, [certificate.id]);

  const isMaster = certificate.levelCode === 'ALL';
  const bodyLine = isMaster
    ? `A1 dan C1 gacha barcha 50 ta akademik dars va 5 ta final imtihonni oʻrtacha ${certificate.score}% natija bilan muvaffaqiyatli tamomlaganligi uchun taqdim etildi.`
    : `TÜRKÇE AKADEMİ ${certificate.levelCode} daraja dasturi va yakuniy imtihonini ${certificate.score}% natija bilan muvaffaqiyatli topshirganligi uchun taqdim etildi.`;

  const issuedDate = (() => {
    try {
      return new Date(certificate.issuedAt).toLocaleDateString(dateLocale);
    } catch {
      return '';
    }
  })();

  const issuedYear = (() => {
    try {
      const y = new Date(certificate.issuedAt).getFullYear();
      return Number.isFinite(y) ? String(y) : '2026';
    } catch {
      return '2026';
    }
  })();

  const goldRibbonId = `gold-rib-${uid}`;
  const goldRibbonThinId = `gold-thin-${uid}`;
  const redRibbonId = `red-rib-${uid}`;
  const redDeepId = `red-deep-${uid}`;
  const sealGoldId = `seal-gold-${uid}`;
  const sealTailId = `seal-tail-${uid}`;

  // Generate 24-point scalloped rosette medallion path
  const rosettePath = (() => {
    const cx = 36;
    const cy = 36;
    const outerR = 23;
    const innerR = 20.2;
    const pts = 24;
    let d = '';
    for (let i = 0; i < pts * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI * i) / pts - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
    }
    return `${d}Z`;
  })();

  return (
    <div
      className={`cert-sheet relative w-full aspect-[297/210] text-white select-none overflow-hidden ${
        compact ? 'rounded-lg shadow-md' : 'rounded-xl shadow-2xl'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 74% 72% at 54% 46%, #A3091B 0%, #6D0011 46%, #3E0009 82%, #240005 100%)',
      }}
    >
      {/* Diagonal Crimson & Champagne Gold Metallic Ribbons */}
      <svg
        aria-hidden="true"
        viewBox="0 0 297 210"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <linearGradient id={goldRibbonId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8C6214" />
            <stop offset="22%" stopColor="#FCE79D" />
            <stop offset="44%" stopColor="#C9972C" />
            <stop offset="68%" stopColor="#FFF6C9" />
            <stop offset="86%" stopColor="#B8861E" />
            <stop offset="100%" stopColor="#F5DC86" />
          </linearGradient>
          <linearGradient id={goldRibbonThinId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C1" />
            <stop offset="50%" stopColor="#C7962B" />
            <stop offset="100%" stopColor="#855D12" />
          </linearGradient>
          <linearGradient id={redRibbonId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5C000B" />
            <stop offset="38%" stopColor="#DF2234" />
            <stop offset="58%" stopColor="#990616" />
            <stop offset="82%" stopColor="#E62E3E" />
            <stop offset="100%" stopColor="#6B000E" />
          </linearGradient>
          <linearGradient id={redDeepId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B0007" />
            <stop offset="100%" stopColor="#7C0312" />
          </linearGradient>
        </defs>

        {/* Top-left deep burgundy corner base */}
        <polygon points="0,0 132,0 0,148" fill={`url(#${redDeepId})`} opacity="0.72" />
        {/* Top-left bright red ribbon */}
        <polygon points="0,0 60,0 0,118" fill="#A10617" opacity="0.92" />
        {/* Top-left angled deep shadow fold */}
        <polygon points="0,126 116,0 154,0 0,152" fill="#2A0005" opacity="0.58" />
        {/* Top-left glossy crimson band */}
        <polygon points="0,138 124,0 144,0 0,164" fill={`url(#${redRibbonId})`} />
        {/* Top-left primary sweeping metallic gold ribbon */}
        <polygon points="0,152 67,0 79,0 0,180" fill={`url(#${goldRibbonId})`} />
        {/* Top-left razor shadow separating ribbon layers */}
        <polygon points="0,180 79,0 82,0 0,186" fill="#240005" opacity="0.48" />
        {/* Top-left secondary fine gold slant */}
        <polygon points="0,128 73,0 75.5,0 0,133" fill={`url(#${goldRibbonThinId})`} opacity="0.88" />
        {/* Soft specular sheen triangle top-left */}
        <polygon points="0,0 24,0 0,48" fill="#FF6B78" opacity="0.16" />

        {/* Bottom-right deep burgundy wedge */}
        <polygon points="297,210 218,210 297,114" fill={`url(#${redDeepId})`} opacity="0.78" />
        {/* Bottom-right shadow fold */}
        <polygon points="222,210 297,102 297,116 232,210" fill="#1F0004" opacity="0.62" />
        {/* Bottom-right glossy crimson metallic ribbon */}
        <polygon points="234,210 297,120 297,140 248,210" fill={`url(#${redRibbonId})`} />
        {/* Bottom-right primary sweeping metallic gold ribbon */}
        <polygon points="262,210 297,118 297,133 272,210" fill={`url(#${goldRibbonId})`} />
        {/* Bottom-right slim gold edge accent */}
        <polygon points="281,210 297,148 297,156 287,210" fill={`url(#${goldRibbonThinId})`} opacity="0.85" />
      </svg>

      {/* Top-Left Scalloped Gold Award Rosette Medallion */}
      <div
        className="absolute z-20"
        style={{
          left: '4.2%',
          top: '4.8%',
          width: compact ? '13.5%' : '14.2%',
        }}
      >
        <svg viewBox="0 0 72 86" className="w-full h-auto drop-shadow-md">
          <defs>
            <linearGradient id={sealGoldId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5C2" />
              <stop offset="35%" stopColor="#D7AD40" />
              <stop offset="70%" stopColor="#FCE79D" />
              <stop offset="100%" stopColor="#946917" />
            </linearGradient>
            <linearGradient id={sealTailId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#B8871E" />
              <stop offset="55%" stopColor="#F5DC86" />
              <stop offset="100%" stopColor="#9E7118" />
            </linearGradient>
          </defs>
          {/* Twin gold ribbon tails */}
          <polygon points="24,49 16,81 26,74 33,82 36,52" fill={`url(#${sealTailId})`} />
          <polygon points="48,49 56,81 46,74 39,82 36,52" fill={`url(#${sealTailId})`} />
          {/* Scalloped outer gold medallion */}
          <path d={rosettePath} fill={`url(#${sealGoldId})`} stroke="#7C5610" strokeWidth="0.6" />
          {/* Inner dark velvet ring */}
          <circle cx="36" cy="36" r="16.5" fill="#2E0007" stroke="#FCE79D" strokeWidth="1.2" />
          <circle cx="36" cy="36" r="14.2" fill="none" stroke="#C7962B" strokeWidth="0.5" opacity="0.7" />
          {/* Medallion text */}
          <text
            x="36"
            y="33.5"
            textAnchor="middle"
            fill="#FCE79D"
            fontSize={isMaster ? '8' : '9.5'}
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            {isMaster ? 'A1–C1' : certificate.levelCode}
          </text>
          <text
            x="36"
            y="43"
            textAnchor="middle"
            fill="#F5DC86"
            fontSize="5.6"
            fontWeight="600"
            letterSpacing="0.8"
            fontFamily="sans-serif"
          >
            {issuedYear}
          </text>
        </svg>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-[8%] py-[6.5%]">
        {/* Top-Right Official Title matching reference */}
        <div className="flex justify-end items-start pt-[1%]">
          <div className="text-right max-w-[66%]">
            <p
              className={`font-sans font-bold uppercase tracking-[0.14em] text-white leading-none ${
                compact ? 'text-[11px] sm:text-[14px]' : 'text-lg sm:text-3xl md:text-[34px]'
              }`}
              style={{ textShadow: '0 2px 10px rgba(0,0,0,0.35)' }}
            >
              {isMaster ? 'MUKAMMALLIK' : 'SERTIFIKAT'}
            </p>
            <p
              className={`font-sans font-light uppercase tracking-[0.18em] text-white/95 mt-[1.8%] leading-tight ${
                compact ? 'text-[6px] sm:text-[8px]' : 'text-[10px] sm:text-base md:text-lg'
              }`}
            >
              {isMaster ? 'RASMIY SERTIFIKATI' : 'TÜRKÇE AKADEMİ'}
            </p>
            <div className="ml-auto mt-[2.6%] w-full min-w-[75%] h-[1.2px] bg-white/80" />
          </div>
        </div>

        {/* Center Recipient Focal Block */}
        <div className="text-center my-auto px-[4%] pt-[2%]">
          <p
            className={`font-sans font-semibold uppercase tracking-[0.2em] text-white/90 ${
              compact ? 'text-[4.6px] sm:text-[6.2px]' : 'text-[8px] sm:text-[11px] md:text-xs'
            }`}
          >
            TANTANALI RAVISHDA TAQDIM ETILADI
          </p>

          <p
            className={`leading-[1.12] truncate px-2 my-[1.5%] ${
              compact ? 'text-[17px] sm:text-[23px]' : 'text-3xl sm:text-5xl md:text-[60px]'
            }`}
            style={{
              fontFamily: '"Great Vibes", "Playfair Display", Georgia, cursive',
              color: '#F7DB82',
              textShadow: '0 2px 12px rgba(24, 0, 4, 0.65), 0 0 18px rgba(247, 219, 130, 0.18)',
            }}
          >
            {certificate.studentName}
          </p>

          <p
            className={`font-sans font-bold uppercase tracking-[0.11em] text-white leading-tight truncate px-2 ${
              compact ? 'text-[5.2px] sm:text-[6.8px]' : 'text-[9px] sm:text-xs md:text-[13px]'
            }`}
          >
            {certificate.titleUz}
          </p>

          <p
            className={`font-sans text-white/85 leading-[1.45] max-w-[78%] mx-auto mt-[1.5%] ${
              compact ? 'text-[4px] sm:text-[5.2px]' : 'text-[7px] sm:text-[10px] md:text-[11px]'
            }`}
          >
            {bodyLine}
          </p>
        </div>

        {/* Bottom Row: DATE | SIGNATURE | Compact QR */}
        <div className="flex items-end justify-between gap-[4%] pb-[1%]">
          <div className="flex-1 grid grid-cols-2 gap-[8%] items-end max-w-[70%] pl-[8%]">
            {/* DATE */}
            <div className="flex flex-col items-center text-center">
              <p
                className={`font-sans font-semibold text-[#FCE79D] leading-none mb-[4%] tabular-nums ${
                  compact ? 'text-[5px] sm:text-[6.5px]' : 'text-[8px] sm:text-xs'
                }`}
              >
                {issuedDate}
              </p>
              <div className="w-full h-[1px] bg-white/80" />
              <p
                className={`font-sans font-semibold uppercase tracking-[0.16em] text-white/90 mt-[4%] ${
                  compact ? 'text-[4px] sm:text-[5px]' : 'text-[7px] sm:text-[9.5px]'
                }`}
              >
                BERILGAN SANA
              </p>
            </div>

            {/* SIGNATURE */}
            <div className="flex flex-col items-center text-center">
              <p
                className={`leading-none mb-[3%] whitespace-nowrap ${
                  compact ? 'text-[8px] sm:text-[11px]' : 'text-sm sm:text-xl md:text-2xl'
                }`}
                style={{
                  fontFamily: '"Great Vibes", "Playfair Display", Georgia, cursive',
                  color: '#F7DB82',
                }}
              >
                Dilnoza Sabirova
              </p>
              <div className="w-full h-[1px] bg-white/80" />
              <p
                className={`font-sans font-semibold uppercase tracking-[0.16em] text-white/90 mt-[4%] ${
                  compact ? 'text-[4px] sm:text-[5px]' : 'text-[7px] sm:text-[9.5px]'
                }`}
              >
                IMZO · MUALLIF
              </p>
            </div>
          </div>

          {/* Compact QR Verification Badge tucked safely inside right zone */}
          <div className="flex flex-col items-center shrink-0 mr-[5%]">
            <div
              className={`bg-white p-[2px] rounded-[3px] shadow-md ${
                compact ? 'w-6 h-6 sm:w-8 sm:h-8' : 'w-11 h-11 sm:w-16 sm:h-16'
              }`}
              style={{ border: '1px solid #E5C158' }}
            >
              {qrUrl ? (
                <img
                  src={qrUrl}
                  alt={`QR ${certificate.id}`}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full bg-white" />
              )}
            </div>
            <p
              className={`font-mono font-semibold text-[#FCE79D] mt-[3px] leading-none truncate ${
                compact ? 'text-[3.4px] sm:text-[4.2px]' : 'text-[5.5px] sm:text-[7.5px]'
              }`}
            >
              {certificate.id}
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Digital Hash */}
      <p
        className={`absolute bottom-[1.4%] left-0 right-0 text-center font-mono text-white/55 truncate px-[14%] pointer-events-none ${
          compact ? 'text-[3px] sm:text-[3.8px]' : 'text-[5px] sm:text-[7px]'
        }`}
      >
        {cp.digitalSignature}: {certificate.signatureHash} · {cp.status}:{' '}
        {certificate.status === 'active' ? cp.active : cp.revoked}
      </p>

      {/* Revoked Watermark */}
      {certificate.status === 'revoked' && (
        <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none bg-black/35">
          <span
            className={`font-serif font-bold tracking-[0.2em] text-[#FCE79D] border-2 border-[#FCE79D] px-4 py-1 -rotate-12 bg-[#3E0009]/80 ${
              compact ? 'text-xs' : 'text-xl sm:text-3xl'
            }`}
          >
            {cp.revoked}
          </span>
        </div>
      )}
    </div>
  );
}
