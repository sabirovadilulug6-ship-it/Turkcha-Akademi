import crypto from 'node:crypto';
import type { CertificateRecord, CertificateVerificationRecord } from '../src/types/academy.ts';

function getPersistentCertSecret(): string {
  const secret = process.env.CERT_SIGNING_SECRET?.trim() || '';
  if (!secret) {
    throw new Error('CERT_SIGNING_SECRET_MISSING');
  }
  return secret;
}

export function isCertSigningConfigured(): boolean {
  return Boolean(process.env.CERT_SIGNING_SECRET?.trim());
}

export function createCertificateSignature(
  id: string,
  studentName: string,
  levelCode: string,
  score: number
): string {
  const secret = getPersistentCertSecret();
  return crypto
    .createHmac('sha256', secret)
    .update(`${id}|${studentName}|${levelCode}|${score}`)
    .digest('hex')
    .slice(0, 16)
    .toUpperCase();
}

export function verifyCertificateSignature(cert: {
  id: string;
  studentName: string;
  levelCode: string;
  score: number;
  signatureHash: string;
}): 'verified' | 'invalid' | 'secret_missing' {
  if (!isCertSigningConfigured()) return 'secret_missing';
  try {
    const expected = createCertificateSignature(
      cert.id,
      cert.studentName,
      cert.levelCode,
      cert.score
    );
    const actual = (cert.signatureHash || '').trim().toUpperCase();
    const expectedBuf = Buffer.from(expected, 'utf8');
    const actualBuf = Buffer.from(actual, 'utf8');
    if (expectedBuf.length !== actualBuf.length) return 'invalid';
    return crypto.timingSafeEqual(expectedBuf, actualBuf) ? 'verified' : 'invalid';
  } catch {
    return 'secret_missing';
  }
}

export function toPublicCertificateVerification(
  cert: CertificateRecord
): CertificateVerificationRecord {
  const signatureStatus = verifyCertificateSignature(cert);
  return {
    id: cert.id,
    studentName: cert.studentName,
    levelCode: cert.levelCode,
    titleUz: cert.titleUz,
    score: cert.score,
    issuedAt: cert.issuedAt,
    status: cert.status,
    signatureValid: signatureStatus === 'verified',
    signatureStatus,
  };
}
