import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import type { CertificateRecord } from '../types/academy';

function transliterateForPdf(input: string): string {
  // jsPDF built-in Helvetica/Times lacks some Turkic/Uzbek combining marks; map cleanly so PDF text never renders garbled glyphs.
  return input
    .replace(/ʻ/g, "'")
    .replace(/ʼ/g, "'")
    .replace(/‘|’/g, "'")
    .replace(/“|”/g, '"')
    .replace(/ğ/g, 'g')
    .replace(/Ğ/g, 'G')
    .replace(/ş/g, 's')
    .replace(/Ş/g, 'S')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'I')
    .replace(/ç/g, 'c')
    .replace(/Ç/g, 'C')
    .replace(/ö/g, 'o')
    .replace(/Ö/g, 'O')
    .replace(/ü/g, 'u')
    .replace(/Ü/g, 'U')
    .replace(/–|—/g, '-');
}

export async function generateCertificateQrDataUrl(certId: string): Promise<string> {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://turkce-akademi.uz';
  const verifyUrl = `${origin}/?verify=${encodeURIComponent(certId)}`;
  return QRCode.toDataURL(verifyUrl, {
    width: 320,
    margin: 1,
    color: {
      dark: '#0B1F3A',
      light: '#FFFFFF',
    },
  });
}

export async function downloadCertificatePdf(cert: CertificateRecord): Promise<void> {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const w = 297;
  const h = 210;

  // Warm parchment-white academy backdrop
  doc.setFillColor(252, 251, 248);
  doc.rect(0, 0, w, h, 'F');

  // Deep navy outer border
  doc.setDrawColor(11, 31, 58);
  doc.setLineWidth(3.5);
  doc.rect(10, 10, w - 20, h - 20);

  // Subtle gold inner hairline frame
  doc.setDrawColor(184, 134, 11);
  doc.setLineWidth(0.7);
  doc.rect(15, 15, w - 30, h - 30);

  // Corner gold ticks
  doc.setDrawColor(200, 16, 46);
  doc.setLineWidth(1.2);
  doc.line(15, 23, 23, 15);
  doc.line(w - 23, 15, w - 15, 23);
  doc.line(15, h - 23, 23, h - 15);
  doc.line(w - 23, h - 15, w - 15, h - 23);

  // Header brand
  doc.setTextColor(11, 31, 58);
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.text('TURKCE AKADEMI', w / 2, 36, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(184, 134, 11);
  doc.text('XALQARO TURK TILI VA MADANIYATI AKADEMIYASI', w / 2, 43, { align: 'center' });

  // Turkish red thin divider
  doc.setDrawColor(200, 16, 46);
  doc.setLineWidth(0.8);
  doc.line(w / 2 - 28, 48, w / 2 + 28, 48);

  // Certificate headline
  doc.setTextColor(11, 31, 58);
  doc.setFont('times', 'bold');
  doc.setFontSize(34);
  doc.text(cert.levelCode === 'ALL' ? 'MUKAMMALLIK SERTIFIKATI' : 'RASMIY SERTIFIKAT', w / 2, 68, {
    align: 'center',
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(71, 85, 105);
  doc.text('Ushbu hujjat quyidagi talabaga muvaffaqiyatli yakunlaganligi uchun taqdim etiladi:', w / 2, 82, {
    align: 'center',
  });

  // Student Name
  doc.setTextColor(11, 31, 58);
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(30);
  doc.text(transliterateForPdf(cert.studentName), w / 2, 100, { align: 'center' });

  doc.setDrawColor(184, 134, 11);
  doc.setLineWidth(0.4);
  doc.line(w / 2 - 65, 105, w / 2 + 65, 105);

  // Level & Description
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(200, 16, 46);
  doc.text(transliterateForPdf(cert.titleUz), w / 2, 118, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(51, 65, 85);
  const bodyLine =
    cert.levelCode === 'ALL'
      ? `A1 dan C1 gacha 50 ta dars va barcha 5 ta final imtihonni o'rtacha ${cert.score}% natija bilan tamomladi.`
      : `${cert.levelCode} daraja dasturi va yakuniy imtihonini ${cert.score}% natija bilan muvaffaqiyatli topshirdi.`;
  doc.text(bodyLine, w / 2, 127, { align: 'center' });

  // Turkish Red Academic Seal (center bottom)
  doc.setFillColor(200, 16, 46);
  doc.circle(w / 2, 158, 13, 'F');
  doc.setDrawColor(184, 134, 11);
  doc.setLineWidth(0.9);
  doc.circle(w / 2, 158, 15.2, 'S');
  doc.setTextColor(255, 255, 255);
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.text(cert.levelCode === 'ALL' ? 'A1-C1' : cert.levelCode, w / 2, 157, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.text('TASDIQLANDI', w / 2, 162, { align: 'center' });

  // Left: Signature of Project Owner
  doc.setTextColor(11, 31, 58);
  doc.setFont('times', 'italic');
  doc.setFontSize(16);
  doc.text('Dilnoza Sabirova', 58, 158, { align: 'center' });
  doc.setDrawColor(100, 116, 139);
  doc.setLineWidth(0.4);
  doc.line(30, 162, 86, 162);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('Loyiha rahbari va muallif', 58, 168, { align: 'center' });
  doc.text(`Berilgan sana: ${new Date(cert.issuedAt).toLocaleDateString('uz-UZ')}`, 58, 175, { align: 'center' });

  // Right: QR Verification Code
  const qrDataUrl = await generateCertificateQrDataUrl(cert.id);
  doc.addImage(qrDataUrl, 'PNG', w - 68, 139, 34, 34);
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(11, 31, 58);
  doc.text(cert.id, w - 51, 178, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('QR orqali tekshiring', w - 51, 183, { align: 'center' });

  // Bottom verification hash
  doc.setFont('courier', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`Raqamli imzo: ${cert.signatureHash}  |  Holat: ${cert.status === 'active' ? 'HAQIQIY' : 'BEKOR QILINGAN'}`, w / 2, 188, {
    align: 'center',
  });

  doc.save(`TURKCE-AKADEMI-${cert.id}.pdf`);
}
