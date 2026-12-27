import type { CertificateLevel, CertificateRecord } from '../types/academy';

export const CERT_DESIGN_SAMPLES: Array<{
  levelCode: CertificateLevel;
  label: string;
  description: string;
  sample: CertificateRecord;
}> = [
  {
    levelCode: 'A1',
    label: 'A1 — Boshlangʻich daraja',
    description: '10 ta boshlangʻich dars va A1 yakuniy imtihoni (80 savol) sertifikati.',
    sample: {
      id: 'TA-A1-NAMUNA',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'A1',
      titleUz: 'Turk tili — A1 Boshlangʻich daraja sertifikati',
      score: 92,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'A1-9F4C-2D8B-E731-NAMUNA',
      status: 'active',
    },
  },
  {
    levelCode: 'A2',
    label: 'A2 — Asosiy daraja',
    description: 'Kundalik muloqot va A2 yakuniy imtihoni (80 savol) rasmiy sertifikati.',
    sample: {
      id: 'TA-A2-NAMUNA',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'A2',
      titleUz: 'Turk tili — A2 Asosiy daraja sertifikati',
      score: 88,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'A2-7B1E-4C0A-D912-NAMUNA',
      status: 'active',
    },
  },
  {
    levelCode: 'B1',
    label: 'B1 — Oʻrta daraja',
    description: 'Erkin nutq, matn tahlili va B1 yakuniy imtihoni rasmiy sertifikati.',
    sample: {
      id: 'TA-B1-NAMUNA',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'B1',
      titleUz: 'Turk tili — B1 Oʻrta daraja sertifikati',
      score: 90,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'B1-3C8D-6F2A-A450-NAMUNA',
      status: 'active',
    },
  },
  {
    levelCode: 'B2',
    label: 'B2 — Yuqori oʻrta daraja',
    description: 'Professional muloqot va B2 yakuniy imtihoni rasmiy sertifikati.',
    sample: {
      id: 'TA-B2-NAMUNA',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'B2',
      titleUz: 'Turk tili — B2 Yuqori oʻrta daraja sertifikati',
      score: 94,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'B2-5E1B-9A4C-C219-NAMUNA',
      status: 'active',
    },
  },
  {
    levelCode: 'C1',
    label: 'C1 — Akademik daraja',
    description: 'Yuqori akademik til bilimi va C1 yakuniy imtihoni rasmiy sertifikati.',
    sample: {
      id: 'TA-C1-NAMUNA',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'C1',
      titleUz: 'Turk tili — C1 Akademik daraja sertifikati',
      score: 95,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'C1-8A2F-1D7E-F084-NAMUNA',
      status: 'active',
    },
  },
  {
    levelCode: 'ALL',
    label: 'A1–C1 Umumiy Mukammallik',
    description: 'Barcha 50 dars va 5 ta final imtihonni tugatganlar uchun 6-chi oliy sertifikat.',
    sample: {
      id: 'TA-ALL-NAMUNA',
      userId: 'sample',
      studentName: 'Aziza Karimova',
      levelCode: 'ALL',
      titleUz: 'Turk tili — A1–C1 Umumiy Mukammallik sertifikati',
      score: 93,
      issuedAt: '2026-05-15T10:00:00.000Z',
      signatureHash: 'ALL-4D9C-7E2B-B615-NAMUNA',
      status: 'active',
    },
  },
];

export const FEATURED_CERT_SAMPLE: CertificateRecord = CERT_DESIGN_SAMPLES[5].sample;
