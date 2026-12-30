import { CheckCircle2, Search, ShieldAlert, XCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { useLanguage } from '../lib/i18n';
import { STORYBOOK_BOSPHORUS_BG } from '../lib/images';
import { getTurkishCertificateTitle } from '../lib/certificateSamples';
import { generateCertificateQrDataUrl } from '../lib/pdfCertificate';
import type { CertificateVerificationRecord } from '../types/academy';

interface VerifyCertViewProps {
  initialCertId?: string;
}

export function VerifyCertView({ initialCertId = '' }: VerifyCertViewProps) {
  const { t, dateLocale } = useLanguage();
  const [certId, setCertId] = useState(initialCertId);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    valid: boolean;
    certificate?: CertificateVerificationRecord;
    error?: string;
  } | null>(null);
  const [qrUrl, setQrUrl] = useState<string | null>(null);

  const runVerify = async (idToCheck: string) => {
    const clean = idToCheck.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setResult(null);
    setQrUrl(null);
    try {
      const res = await apiRequest<{ valid: boolean; certificate: CertificateVerificationRecord }>(
        `/api/certificates/verify/${encodeURIComponent(clean)}`
      );
      setResult(res);
      const qr = await generateCertificateQrDataUrl(res.certificate.id);
      setQrUrl(qr);
    } catch (err) {
      setResult({
        valid: false,
        error: err instanceof Error ? err.message : t.verify.notFound,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialCertId) {
      setCertId(initialCertId);
      runVerify(initialCertId);
    }
  }, [initialCertId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runVerify(certId);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <div className="clay-frame rounded-[34px] mb-8">
        <div className="story-page-banner rounded-[26px] px-6 sm:px-9 py-9 text-center">
          <img
            src={STORYBOOK_BOSPHORUS_BG}
            alt=""
            aria-hidden="true"
            className="story-banner-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 story-banner-scrim-center"
          />
          <div className="relative z-10">
            <p className="text-xs font-semibold story-banner-kicker mb-2">{t.verify.kicker}</p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold story-banner-title mb-3">
              {t.verify.title}
            </h1>
            <p className="text-sm sm:text-base story-banner-text max-w-xl mx-auto">
              {t.verify.desc}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-10">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#9A8D84] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder={t.verify.placeholder}
            className="w-full pl-10 pr-4 py-3 font-mono text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none uppercase"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] disabled:opacity-60 transition-colors shrink-0 cursor-pointer"
        >
          {loading ? t.verify.checking : t.verify.submit}
        </button>
      </form>

      {result && (
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 sm:p-8 animate-fade-in">
          {result.certificate ? (
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-2">
                  {result.valid ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : result.certificate.signatureStatus === 'secret_missing' ? (
                    <ShieldAlert className="w-5 h-5 text-amber-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#B85C4F]" />
                  )}
                  <span
                    className={`text-sm font-semibold ${
                      result.valid
                        ? 'text-emerald-700'
                        : result.certificate.signatureStatus === 'secret_missing'
                          ? 'text-amber-700'
                          : 'text-[#944237]'
                    }`}
                  >
                    {result.certificate.status === 'revoked'
                      ? t.verify.revoked
                      : result.certificate.signatureStatus === 'verified'
                        ? t.verify.verified
                        : result.certificate.signatureStatus === 'secret_missing'
                          ? t.verify.secretMissing
                          : t.verify.mismatch}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-[#7D7067]">{t.verify.studentLabel}</p>
                  <p className="font-display text-2xl font-semibold text-[#2C221E]">
                    {result.certificate.studentName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#7D7067]">{t.verify.certLabel}</p>
                  <p className="text-sm font-semibold text-[#2C221E]">{getTurkishCertificateTitle(result.certificate.levelCode)}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 text-xs">
                  <div>
                    <p className="text-[#7D7067]">{t.verify.idLabel}</p>
                    <p className="font-mono font-semibold text-[#2C221E] mt-0.5 tabular-nums">
                      {result.certificate.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#7D7067]">{t.verify.scoreLabel}</p>
                    <p className="font-semibold text-[#2C221E] mt-0.5 tabular-nums">
                      {result.certificate.score}%
                    </p>
                  </div>
                  <div>
                    <p className="text-[#7D7067]">{t.verify.dateLabel}</p>
                    <p className="font-semibold text-[#2C221E] mt-0.5 tabular-nums">
                      {new Date(result.certificate.issuedAt).toLocaleDateString(dateLocale)}
                    </p>
                  </div>
                </div>
              </div>

              {qrUrl && (
                <div className="shrink-0 text-center p-3 border border-[#E8DFD6] rounded-lg bg-[#FBF8F5]">
                  <img src={qrUrl} alt={t.verify.qrAlt} className="w-32 h-32 mx-auto" />
                  <p className="font-mono text-[10px] text-[#7D7067] mt-1">{result.certificate.id}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4">
              <XCircle className="w-8 h-8 text-[#B85C4F] mx-auto mb-2" />
              <p className="text-sm font-semibold text-[#2C221E] mb-1">{t.verify.notFound}</p>
              <p className="text-xs text-[#7D7067]">{result.error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
