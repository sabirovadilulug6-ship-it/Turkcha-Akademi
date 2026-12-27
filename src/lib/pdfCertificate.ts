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
      dark: '#3E0009',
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
  const isMaster = cert.levelCode === 'ALL';

  // Deep Turkish burgundy-crimson backdrop matching reference design
  doc.setFillColor(109, 0, 17);
  doc.rect(0, 0, w, h, 'F');

  // Subtle darker outer vignette bands
  doc.setFillColor(62, 0, 9);
  doc.triangle(0, 0, 132, 0, 0, 148, 'F');
  doc.triangle(w, h, 218, h, w, 114, 'F');

  // Warm ruby central glow approximation
  doc.setFillColor(138, 8, 25);
  doc.ellipse(160, 96, 115, 82, 'F');

  // Re-lay clean corner shadow folds over central glow
  doc.setFillColor(62, 0, 9);
  doc.triangle(0, 0, 132, 0, 0, 148, 'F');
  doc.triangle(w, h, 218, h, w, 114, 'F');

  // Top-left glossy crimson ribbon
  doc.setFillColor(176, 14, 30);
  doc.triangle(0, 0, 62, 0, 0, 120, 'F');
  doc.triangle(0, 138, 124, 0, 144, 0, 'F');
  doc.triangle(0, 138, 144, 0, 0, 164, 'F');

  // Top-left champagne gold metallic ribbon
  doc.setFillColor(218, 178, 72);
  doc.triangle(0, 152, 67, 0, 79, 0, 'F');
  doc.triangle(0, 152, 79, 0, 0, 180, 'F');
  doc.setFillColor(250, 232, 158);
  doc.triangle(0, 158, 72, 0, 75, 0, 'F');
  doc.triangle(0, 158, 75, 0, 0, 166, 'F');

  // Fine gold slant line top-left
  doc.setDrawColor(245, 220, 134);
  doc.setLineWidth(1.2);
  doc.line(0, 130, 74, 0);

  // Bottom-right glossy crimson ribbon
  doc.setFillColor(176, 14, 30);
  doc.triangle(234, h, w, 120, w, 140, 'F');
  doc.triangle(234, h, w, 140, 248, h, 'F');

  // Bottom-right champagne gold metallic ribbon
  doc.setFillColor(218, 178, 72);
  doc.triangle(262, h, w, 118, w, 133, 'F');
  doc.triangle(262, h, w, 133, 272, h, 'F');
  doc.setFillColor(250, 232, 158);
  doc.triangle(266, h, w, 122, w, 126, 'F');

  // Top-left gold award medallion with twin tails
  doc.setFillColor(212, 170, 62);
  doc.triangle(25, 36, 20, 56, 29, 51, 'F');
  doc.triangle(29, 51, 32, 56, 33, 38, 'F');
  doc.triangle(39, 36, 44, 56, 35, 51, 'F');
  doc.triangle(35, 51, 32, 56, 31, 38, 'F');

  doc.setFillColor(240, 205, 102);
  doc.circle(32, 28, 13.5, 'F');
  doc.setDrawColor(148, 105, 23);
  doc.setLineWidth(0.7);
  doc.circle(32, 28, 13.5, 'S');
  doc.setFillColor(46, 0, 7);
  doc.circle(32, 28, 10.6, 'F');
  doc.setDrawColor(252, 231, 157);
  doc.setLineWidth(0.5);
  doc.circle(32, 28, 10.6, 'S');

  doc.setTextColor(252, 231, 157);
  doc.setFont('times', 'bold');
  doc.setFontSize(isMaster ? 7.5 : 10);
  doc.text(isMaster ? 'A1-C1' : cert.levelCode, 32, 27, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(5.8);
  const yearStr = (() => {
    try {
      return String(new Date(cert.issuedAt).getFullYear());
    } catch {
      return '2026';
    }
  })();
  doc.text(yearStr, 32, 32.5, { align: 'center' });

  // Top-right white tracked heading
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.text(isMaster ? 'MUKAMMALLIK' : 'SERTIFIKAT', w - 24, 34, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.text(isMaster ? 'RASMIY SERTIFIKATI' : 'TURKCE AKADEMI', w - 24, 44, { align: 'right' });

  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.55);
  doc.line(w - 118, 49, w - 24, 49);

  // Center recipient focal block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(248, 240, 240);
  doc.text('TANTANALI RAVISHDA TAQDIM ETILADI', w / 2, 74, { align: 'center' });

  // Recipient Name in gold italic serif
  doc.setTextColor(247, 219, 130);
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(40);
  doc.text(transliterateForPdf(cert.studentName), w / 2, 95, { align: 'center' });

  // Certificate Title & Description
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(255, 255, 255);
  doc.text(transliterateForPdf(cert.titleUz).toUpperCase(), w / 2, 111, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(240, 232, 232);
  const bodyLine = isMaster
    ? `A1 dan C1 gacha barcha 50 ta akademik dars va 5 ta final imtihonni o'rtacha ${cert.score}% natija bilan muvaffaqiyatli tamomlaganligi uchun taqdim etildi.`
    : `TURKCE AKADEMI ${cert.levelCode} daraja dasturi va yakuniy imtihonini ${cert.score}% natija bilan muvaffaqiyatli topshirganligi uchun taqdim etildi.`;
  doc.text(bodyLine, w / 2, 121, { align: 'center', maxWidth: 195 });

  // Bottom DATE line
  const dateStr = (() => {
    try {
      return new Date(cert.issuedAt).toLocaleDateString('uz-UZ');
    } catch {
      return '';
    }
  })();
  doc.setTextColor(252, 231, 157);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(dateStr, 86, 160, { align: 'center' });
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.5);
  doc.line(58, 164, 114, 164);
  doc.setTextColor(245, 240, 240);
  doc.setFontSize(8.5);
  doc.text('BERILGAN SANA', 86, 171, { align: 'center' });

  // Bottom SIGNATURE line
  doc.setTextColor(247, 219, 130);
  doc.setFont('times', 'italic');
  doc.setFontSize(19);
  doc.text('Dilnoza Sabirova', 166, 159, { align: 'center' });
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.5);
  doc.line(136, 164, 196, 164);
  doc.setTextColor(245, 240, 240);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('IMZO - MUALLIF', 166, 171, { align: 'center' });

  // Right-bottom safe zone QR code
  const qrDataUrl = await generateCertificateQrDataUrl(cert.id);
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(229, 193, 88);
  doc.setLineWidth(0.7);
  doc.rect(222, 138, 30, 30, 'FD');
  doc.addImage(qrDataUrl, 'PNG', 223.5, 139.5, 27, 27);
  doc.setFont('courier', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(252, 231, 157);
  doc.text(cert.id, 237, 174, { align: 'center' });

  // Footer digital signature hash
  doc.setFont('courier', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(235, 215, 215);
  doc.text(
    `Raqamli imzo: ${cert.signatureHash}  |  Holat: ${cert.status === 'active' ? 'HAQIQIY' : 'BEKOR QILINGAN'}`,
    w / 2,
    198,
    { align: 'center' }
  );

  doc.save(`TURKCE-AKADEMI-${cert.id}.pdf`);
}
