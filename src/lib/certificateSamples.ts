import type { CertificateLevel, CertificateRecord } from '../types/academy';

export const TURKISH_CERT_TITLES: Record<CertificateLevel, string> = {
  A1: 'Türkçe — A1 Başlangıç Düzeyi Sertifikası',
  A2: 'Türkçe — A2 Temel Düzey Sertifikası',
  B1: 'Türkçe — B1 Orta Düzey Sertifikası',
  B2: 'Türkçe — B2 Orta Üstü Düzey Sertifikası',
  C1: 'Türkçe — C1 Akademik Düzey Sertifikası',
  ALL: 'Türkçe — A1–C1 Genel Mükemmellik Sertifikası',
};

export function getTurkishCertificateTitle(levelCode: CertificateLevel): string {
  return TURKISH_CERT_TITLES[levelCode] || TURKISH_CERT_TITLES.ALL;
}

export const CERT_DESIGN_SAMPLES: Array<{
  levelCode: CertificateLevel;
  label: string;
  description: string;
  sample: CertificateRecord;
}> = [
  {
    levelCode: 'A1',
    label: 'A1 — Başlangıç düzeyi',
    description: '10 başlangıç dersi ve A1 final sınavı (80 soru) resmî sertifikası.',
    sample: {
      id: 'TA-A1-ORNEK',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'A1',
      titleUz: TURKISH_CERT_TITLES.A1,
      score: 92,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'A1-9F4C-2D8B-E731-ORNEK',
      status: 'active',
    },
  },
  {
    levelCode: 'A2',
    label: 'A2 — Temel düzey',
    description: 'Günlük iletişim ve A2 final sınavı (80 soru) resmî sertifikası.',
    sample: {
      id: 'TA-A2-ORNEK',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'A2',
      titleUz: TURKISH_CERT_TITLES.A2,
      score: 88,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'A2-7B1E-4C0A-D912-ORNEK',
      status: 'active',
    },
  },
  {
    levelCode: 'B1',
    label: 'B1 — Orta düzey',
    description: 'Akıcı konuşma, metin çözümleme ve B1 final sınavı resmî sertifikası.',
    sample: {
      id: 'TA-B1-ORNEK',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'B1',
      titleUz: TURKISH_CERT_TITLES.B1,
      score: 90,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'B1-3C8D-6F2A-A450-ORNEK',
      status: 'active',
    },
  },
  {
    levelCode: 'B2',
    label: 'B2 — Orta üstü düzey',
    description: 'Profesyonel iletişim ve B2 final sınavı resmî sertifikası.',
    sample: {
      id: 'TA-B2-ORNEK',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'B2',
      titleUz: TURKISH_CERT_TITLES.B2,
      score: 94,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'B2-5E1B-9A4C-C219-ORNEK',
      status: 'active',
    },
  },
  {
    levelCode: 'C1',
    label: 'C1 — Akademik düzey',
    description: 'İleri akademik dil yetkinliği ve C1 final sınavı resmî sertifikası.',
    sample: {
      id: 'TA-C1-ORNEK',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'C1',
      titleUz: TURKISH_CERT_TITLES.C1,
      score: 95,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'C1-8A2F-1D7E-F084-ORNEK',
      status: 'active',
    },
  },
  {
    levelCode: 'ALL',
    label: 'A1–C1 Genel Mükemmellik',
    description: 'Tüm 50 dersi ve 5 final sınavını tamamlayanlara verilen 6. üstün başarı sertifikası.',
    sample: {
      id: 'TA-ALL-ORNEK',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'ALL',
      titleUz: TURKISH_CERT_TITLES.ALL,
      score: 93,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'ALL-4D9C-7E2B-B615-ORNEK',
      status: 'active',
    },
  },
];

export const FEATURED_CERT_SAMPLE: CertificateRecord = CERT_DESIGN_SAMPLES[5].sample;
