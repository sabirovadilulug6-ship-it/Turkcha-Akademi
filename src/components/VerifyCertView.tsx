import { CheckCircle2, Search, ShieldAlert, XCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { generateCertificateQrDataUrl } from '../lib/pdfCertificate';
import type { CertificateVerificationRecord } from '../types/academy';

interface VerifyCertViewProps {
  initialCertId?: string;
}

export function VerifyCertView({ initialCertId = '' }: VerifyCertViewProps) {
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
        error: err instanceof Error ? err.message : 'Sertifikat topilmadi.',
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
      <div className="text-center mb-10">
        <p className="text-xs font-medium text-[#9E7311] mb-2">Rasmiy reyestr</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] mb-3">
          Sertifikat haqiqiyligini tekshirish
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
          Sertifikatdagi noyob ID raqamini (masalan, TA-A1-7F9A21) kiriting yoki hujjatdagi QR-kodni skanerlang.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-10">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="Masalan: TA-A1-XXXXXX"
            className="w-full pl-10 pr-4 py-3 font-mono text-sm bg-white border border-slate-300 rounded-lg focus:border-[#0B1F3A] focus:outline-none uppercase"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] disabled:opacity-60 transition-colors shrink-0 cursor-pointer"
        >
          {loading ? 'Tekshirilmoqda...' : 'Tekshirish'}
        </button>
      </form>

      {result && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 animate-fade-in">
          {result.certificate ? (
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-2">
                  {result.valid ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : result.certificate.signatureStatus === 'secret_missing' ? (
                    <ShieldAlert className="w-5 h-5 text-amber-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#C8102E]" />
                  )}
                  <span
                    className={`text-sm font-semibold ${
                      result.valid
                        ? 'text-emerald-700'
                        : result.certificate.signatureStatus === 'secret_missing'
                          ? 'text-amber-700'
                          : 'text-[#A00C24]'
                    }`}
                  >
                    {result.certificate.status === 'revoked'
                      ? 'Ushbu sertifikat bekor qilingan'
                      : result.certificate.signatureStatus === 'verified'
                        ? 'Tasdiqlangan va raqamli imzosi haqiqiy sertifikat'
                        : result.certificate.signatureStatus === 'secret_missing'
                          ? 'Serverda CERT_SIGNING_SECRET sozlanmaganligi sababli imzo tekshirilmadi'
                          : 'Diqqat: sertifikat raqamli imzosi mos kelmadi'}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Talaba</p>
                  <p className="font-display text-2xl font-semibold text-[#0B1F3A]">
                    {result.certificate.studentName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Sertifikat</p>
                  <p className="text-sm font-semibold text-[#0B1F3A]">{result.certificate.titleUz}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 text-xs">
                  <div>
                    <p className="text-slate-500">ID raqam</p>
                    <p className="font-mono font-semibold text-[#0B1F3A] mt-0.5 tabular-nums">
                      {result.certificate.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Natija</p>
                    <p className="font-semibold text-[#0B1F3A] mt-0.5 tabular-nums">
                      {result.certificate.score}%
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Sana</p>
                    <p className="font-semibold text-[#0B1F3A] mt-0.5 tabular-nums">
                      {new Date(result.certificate.issuedAt).toLocaleDateString('uz-UZ')}
                    </p>
                  </div>
                </div>
              </div>

              {qrUrl && (
                <div className="shrink-0 text-center p-3 border border-slate-200 rounded-lg bg-[#F8FAFC]">
                  <img src={qrUrl} alt="Sertifikat QR kodi" className="w-32 h-32 mx-auto" />
                  <p className="font-mono text-[10px] text-slate-500 mt-1">{result.certificate.id}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4">
              <XCircle className="w-8 h-8 text-[#C8102E] mx-auto mb-2" />
              <p className="text-sm font-semibold text-[#0B1F3A] mb-1">Sertifikat topilmadi</p>
              <p className="text-xs text-slate-500">{result.error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
