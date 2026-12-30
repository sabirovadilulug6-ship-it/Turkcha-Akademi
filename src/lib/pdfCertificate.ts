import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import type { CertificateRecord } from '../types/academy';
import { getTurkishCertificateTitle } from './certificateSamples';

function transliterateForPdf(input: string): string {
  // Fallback for built-in jsPDF Helvetica/Times fonts which lack Turkish diacritics (ğ, ş, ı, İ, ç, ö, ü, î).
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
    .replace(/î/g, 'i')
    .replace(/Î/g, 'I')
    .replace(/â/g, 'a')
    .replace(/Â/g, 'A')
    .replace(/–|—/g, '-');
}

function toTurkishUpper(input: string): string {
  return input.toLocaleUpperCase('tr-TR');
}

function getTurkishBodyLine(cert: CertificateRecord): string {
  if (cert.levelCode === 'ALL') {
    return `A1’den C1’e kadar tüm 50 akademik dersi ve 5 final sınavını ortalama %${cert.score} başarıyla tamamladığı için takdim edilmiştir.`;
  }
  return `TÜRKÇE AKADEMİ ${cert.levelCode} düzeyi programını ve final sınavını %${cert.score} başarıyla tamamladığı için takdim edilmiştir.`;
}

function formatTurkishDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('tr-TR');
  } catch {
    return '';
  }
}

function getYearString(iso: string): string {
  try {
    const y = new Date(iso).getFullYear();
    return Number.isFinite(y) ? String(y) : '2026';
  } catch {
    return '2026';
  }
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

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawPolygon(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  fill: string | CanvasGradient,
  alpha = 1,
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
): void {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  lines.forEach((line, idx) => {
    ctx.fillText(line, cx, startY + idx * lineHeight);
  });
}

async function renderCertificateCanvasPng(
  cert: CertificateRecord,
  qrDataUrl: string,
): Promise<string | null> {
  if (typeof document === 'undefined') return null;

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Proceed with available fallback fonts
  }

  // Scale 297×210 mm coordinate system by 8 → 2376×1680 px (~203 DPI crisp A4 landscape)
  const S = 8;
  const W = 297;
  const H = 210;
  const canvas = document.createElement('canvas');
  canvas.width = W * S;
  canvas.height = H * S;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.scale(S, S);
  const isMaster = cert.levelCode === 'ALL';
  const titleTr = toTurkishUpper(getTurkishCertificateTitle(cert.levelCode));
  const bodyLine = getTurkishBodyLine(cert);
  const dateStr = formatTurkishDate(cert.issuedAt);
  const yearStr = getYearString(cert.issuedAt);

  // Radial burgundy-crimson background matching CertificatePreview
  const bg = ctx.createRadialGradient(W * 0.54, H * 0.46, 8, W * 0.54, H * 0.46, W * 0.72);
  bg.addColorStop(0, '#A3091B');
  bg.addColorStop(0.46, '#6D0011');
  bg.addColorStop(0.82, '#3E0009');
  bg.addColorStop(1, '#240005');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Gradients for diagonal ribbons
  const goldRibbon = ctx.createLinearGradient(0, H, W, 0);
  goldRibbon.addColorStop(0, '#8C6214');
  goldRibbon.addColorStop(0.22, '#FCE79D');
  goldRibbon.addColorStop(0.44, '#C9972C');
  goldRibbon.addColorStop(0.68, '#FFF6C9');
  goldRibbon.addColorStop(0.86, '#B8861E');
  goldRibbon.addColorStop(1, '#F5DC86');

  const goldThin = ctx.createLinearGradient(0, 0, W, H);
  goldThin.addColorStop(0, '#FFF3C1');
  goldThin.addColorStop(0.5, '#C7962B');
  goldThin.addColorStop(1, '#855D12');

  const redRibbon = ctx.createLinearGradient(0, H, W, 0);
  redRibbon.addColorStop(0, '#5C000B');
  redRibbon.addColorStop(0.38, '#DF2234');
  redRibbon.addColorStop(0.58, '#990616');
  redRibbon.addColorStop(0.82, '#E62E3E');
  redRibbon.addColorStop(1, '#6B000E');

  const redDeep = ctx.createLinearGradient(0, 0, W, H);
  redDeep.addColorStop(0, '#3B0007');
  redDeep.addColorStop(1, '#7C0312');

  // Top-left ribbons
  drawPolygon(ctx, [[0, 0], [132, 0], [0, 148]], redDeep, 0.72);
  drawPolygon(ctx, [[0, 0], [60, 0], [0, 118]], '#A10617', 0.92);
  drawPolygon(ctx, [[0, 126], [116, 0], [154, 0], [0, 152]], '#2A0005', 0.58);
  drawPolygon(ctx, [[0, 138], [124, 0], [144, 0], [0, 164]], redRibbon);
  drawPolygon(ctx, [[0, 152], [67, 0], [79, 0], [0, 180]], goldRibbon);
  drawPolygon(ctx, [[0, 180], [79, 0], [82, 0], [0, 186]], '#240005', 0.48);
  drawPolygon(ctx, [[0, 128], [73, 0], [75.5, 0], [0, 133]], goldThin, 0.88);
  drawPolygon(ctx, [[0, 0], [24, 0], [0, 48]], '#FF6B78', 0.16);

  // Bottom-right ribbons
  drawPolygon(ctx, [[W, H], [218, H], [W, 114]], redDeep, 0.78);
  drawPolygon(ctx, [[222, H], [W, 102], [W, 116], [232, H]], '#1F0004', 0.62);
  drawPolygon(ctx, [[234, H], [W, 120], [W, 140], [248, H]], redRibbon);
  drawPolygon(ctx, [[262, H], [W, 118], [W, 133], [272, H]], goldRibbon);
  drawPolygon(ctx, [[281, H], [W, 148], [W, 156], [287, H]], goldThin, 0.85);

  // Top-left scalloped gold award medallion
  const sealX = 12.5;
  const sealY = 10;
  const sealScale = 0.58;
  ctx.save();
  ctx.translate(sealX, sealY);
  ctx.scale(sealScale, sealScale);

  const sealTail = ctx.createLinearGradient(0, 48, 0, 82);
  sealTail.addColorStop(0, '#B8871E');
  sealTail.addColorStop(0.55, '#F5DC86');
  sealTail.addColorStop(1, '#9E7118');
  drawPolygon(ctx, [[24, 49], [16, 81], [26, 74], [33, 82], [36, 52]], sealTail);
  drawPolygon(ctx, [[48, 49], [56, 81], [46, 74], [39, 82], [36, 52]], sealTail);

  const sealGold = ctx.createLinearGradient(12, 12, 60, 60);
  sealGold.addColorStop(0, '#FFF5C2');
  sealGold.addColorStop(0.35, '#D7AD40');
  sealGold.addColorStop(0.7, '#FCE79D');
  sealGold.addColorStop(1, '#946917');
  ctx.beginPath();
  const pts = 24;
  for (let i = 0; i < pts * 2; i++) {
    const r = i % 2 === 0 ? 23 : 20.2;
    const angle = (Math.PI * i) / pts - Math.PI / 2;
    const x = 36 + r * Math.cos(angle);
    const y = 36 + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = sealGold;
  ctx.fill();
  ctx.strokeStyle = '#7C5610';
  ctx.lineWidth = 0.6;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(36, 36, 16.5, 0, Math.PI * 2);
  ctx.fillStyle = '#2E0007';
  ctx.fill();
  ctx.strokeStyle = '#FCE79D';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(36, 36, 14.2, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(199,150,43,0.7)';
  ctx.lineWidth = 0.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FCE79D';
  ctx.font = `700 ${isMaster ? 8 : 9.5}px Georgia, serif`;
  ctx.fillText(isMaster ? 'A1–C1' : cert.levelCode, 36, 31.5);
  ctx.fillStyle = '#F5DC86';
  ctx.font = '600 5.6px system-ui, -apple-system, sans-serif';
  ctx.fillText(yearStr, 36, 41.5);
  ctx.restore();

  // Top-right Turkish heading
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 1;
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(isMaster ? 'MÜKEMMELLİK' : 'SERTİFİKA', W - 24, 34);
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.font = '300 12px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(isMaster ? 'RESMÎ SERTİFİKASI' : 'TÜRKÇE AKADEMİ', W - 24, 44);

  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.lineWidth = 0.55;
  ctx.beginPath();
  ctx.moveTo(W - 120, 49);
  ctx.lineTo(W - 24, 49);
  ctx.stroke();

  // Center recipient block
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = '600 7.2px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText('ONURLA TAKDİM EDİLİR', W / 2, 74);

  // Student name in golden cursive
  ctx.fillStyle = '#F7DB82';
  ctx.shadowColor = 'rgba(24,0,4,0.65)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 1;
  ctx.font = 'italic 34px "Great Vibes", "Playfair Display", Georgia, serif';
  ctx.fillText(cert.studentName, W / 2, 96, 225);
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Turkish Certificate Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 8.5px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(titleTr, W / 2, 111, 225);

  // Turkish Body Line
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '400 7px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  drawWrappedText(ctx, bodyLine, W / 2, 121, 188, 10.5);

  // Bottom date column
  ctx.fillStyle = '#FCE79D';
  ctx.font = '600 8.2px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(dateStr, 86, 159.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(58, 163.5);
  ctx.lineTo(114, 163.5);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = '600 6.2px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText('VERİLİŞ TARİHİ', 86, 170.5);

  // Bottom signature column
  ctx.fillStyle = '#F7DB82';
  ctx.font = 'italic 16px "Great Vibes", "Playfair Display", Georgia, serif';
  ctx.fillText('Dilnoza Sabirova', 166, 159);
  ctx.beginPath();
  ctx.moveTo(136, 163.5);
  ctx.lineTo(196, 163.5);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = '600 6.2px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText('İMZA · KURUCU', 166, 170.5);

  // Bottom-right QR code box
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E5C158';
  ctx.lineWidth = 0.7;
  ctx.fillRect(222, 138, 30, 30);
  ctx.strokeRect(222, 138, 30, 30);
  try {
    const qrImg = await loadImage(qrDataUrl);
    ctx.drawImage(qrImg, 223.5, 139.5, 27, 27);
  } catch {
    // QR failed to decode
  }
  ctx.fillStyle = '#FCE79D';
  ctx.font = '600 5.6px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(cert.id, 237, 174);

  // Bottom digital signature footer (Turkish)
  ctx.fillStyle = 'rgba(255,255,255,0.62)';
  ctx.font = '400 5.2px ui-monospace, SFMono-Regular, Menlo, monospace';
  const statusTr = cert.status === 'active' ? 'GEÇERLİ' : 'İPTAL EDİLDİ';
  ctx.fillText(`Dijital imza: ${cert.signatureHash} · Durum: ${statusTr}`, W / 2, 199);

  // Revoked watermark (Turkish)
  if (cert.status === 'revoked') {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, 0, W, H);
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-0.21);
    ctx.fillStyle = 'rgba(62,0,9,0.85)';
    ctx.strokeStyle = '#FCE79D';
    ctx.lineWidth = 1.4;
    ctx.fillRect(-52, -13, 104, 26);
    ctx.strokeRect(-52, -13, 104, 26);
    ctx.fillStyle = '#FCE79D';
    ctx.font = '700 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('İPTAL EDİLDİ', 0, 1);
    ctx.restore();
  }

  return canvas.toDataURL('image/png');
}

export async function downloadCertificatePdf(cert: CertificateRecord): Promise<void> {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const w = 297;
  const h = 210;
  const qrDataUrl = await generateCertificateQrDataUrl(cert.id);

  // Primary: high-res canvas render preserving 100% authentic Turkish diacritics & design
  try {
    const pngDataUrl = await renderCertificateCanvasPng(cert, qrDataUrl);
    if (pngDataUrl) {
      doc.addImage(pngDataUrl, 'PNG', 0, 0, w, h, undefined, 'FAST');
      doc.save(`TURKCE-AKADEMI-${cert.id}.pdf`);
      return;
    }
  } catch {
    // Fall through to vector Turkish fallback
  }

  // Vector fallback in Turkish (ASCII-transliterated for built-in jsPDF font safety)
  const isMaster = cert.levelCode === 'ALL';
  const titleTr = toTurkishUpper(getTurkishCertificateTitle(cert.levelCode));
  const bodyLine = getTurkishBodyLine(cert);
  const dateStr = formatTurkishDate(cert.issuedAt);
  const yearStr = getYearString(cert.issuedAt);

  doc.setFillColor(109, 0, 17);
  doc.rect(0, 0, w, h, 'F');
  doc.setFillColor(62, 0, 9);
  doc.triangle(0, 0, 132, 0, 0, 148, 'F');
  doc.triangle(w, h, 218, h, w, 114, 'F');
  doc.setFillColor(176, 14, 30);
  doc.triangle(0, 0, 62, 0, 0, 120, 'F');
  doc.triangle(0, 138, 124, 0, 144, 0, 'F');
  doc.triangle(0, 138, 144, 0, 0, 164, 'F');
  doc.setFillColor(218, 178, 72);
  doc.triangle(0, 152, 67, 0, 79, 0, 'F');
  doc.triangle(0, 152, 79, 0, 0, 180, 'F');
  doc.setFillColor(212, 170, 62);
  doc.circle(32, 28, 13.5, 'F');
  doc.setFillColor(46, 0, 7);
  doc.circle(32, 28, 10.6, 'F');
  doc.setTextColor(252, 231, 157);
  doc.setFont('times', 'bold');
  doc.setFontSize(isMaster ? 7.5 : 10);
  doc.text(isMaster ? 'A1-C1' : cert.levelCode, 32, 27, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(5.8);
  doc.text(yearStr, 32, 32.5, { align: 'center' });

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.text(isMaster ? 'MUKEMMELLIK' : 'SERTIFIKA', w - 24, 34, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.text(isMaster ? 'RESMI SERTIFIKASI' : 'TURKCE AKADEMI', w - 24, 44, { align: 'right' });
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.55);
  doc.line(w - 118, 49, w - 24, 49);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('ONURLA TAKDIM EDILIR', w / 2, 74, { align: 'center' });

  doc.setTextColor(247, 219, 130);
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(40);
  doc.text(transliterateForPdf(cert.studentName), w / 2, 95, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  doc.text(transliterateForPdf(titleTr), w / 2, 111, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(240, 232, 232);
  doc.text(transliterateForPdf(bodyLine), w / 2, 121, { align: 'center', maxWidth: 195 });

  doc.setTextColor(252, 231, 157);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(dateStr, 86, 160, { align: 'center' });
  doc.line(58, 164, 114, 164);
  doc.setTextColor(245, 240, 240);
  doc.setFontSize(8.5);
  doc.text('VERILIS TARIHI', 86, 171, { align: 'center' });

  doc.setTextColor(247, 219, 130);
  doc.setFont('times', 'italic');
  doc.setFontSize(19);
  doc.text('Dilnoza Sabirova', 166, 159, { align: 'center' });
  doc.line(136, 164, 196, 164);
  doc.setTextColor(245, 240, 240);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('IMZA - KURUCU', 166, 171, { align: 'center' });

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(229, 193, 88);
  doc.setLineWidth(0.7);
  doc.rect(222, 138, 30, 30, 'FD');
  doc.addImage(qrDataUrl, 'PNG', 223.5, 139.5, 27, 27);
  doc.setFont('courier', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(252, 231, 157);
  doc.text(cert.id, 237, 174, { align: 'center' });

  doc.setFont('courier', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(235, 215, 215);
  doc.text(
    `Dijital imza: ${cert.signatureHash}  |  Durum: ${cert.status === 'active' ? 'GECERLI' : 'IPTAL EDILDI'}`,
    w / 2,
    198,
    { align: 'center' },
  );

  doc.save(`TURKCE-AKADEMI-${cert.id}.pdf`);
}
