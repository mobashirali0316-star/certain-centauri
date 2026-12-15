import type { CalculationResult, FactorWeights } from './calculator';
import { TRANSLATIONS, type Language } from './i18n';
import { formatCurrency } from './utils';

export function formatPdfCurrency(amount: number, symbol: string): string {
  return formatCurrency(amount, symbol);
}

/**
 * Wraps text into lines that fit within maxWidth using Canvas 2D measureText.
 */
function wrapCanvasText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      // If a single word is wider than maxWidth, break by characters
      if (ctx.measureText(word).width > maxWidth) {
        let chunk = '';
        for (const ch of word) {
          if (ctx.measureText(chunk + ch).width <= maxWidth) {
            chunk += ch;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        currentLine = chunk;
      } else {
        currentLine = word;
      }
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines.length > 0 ? lines : [''];
}

/**
 * Truncates single-line cell text with an ellipsis if it exceeds maxWidth.
 */
function fitCellText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text;
  while (trimmed.length > 1 && ctx.measureText(trimmed + '…').width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed + '…';
}

/**
 * Generates and downloads a localized, Unicode/Devanagari-safe A4 PDF report
 * preserving the exact RentDivider PDF design.
 */
export async function downloadPDF(
  propertyName: string,
  result: CalculationResult,
  currencySymbol: string = '$',
  weights?: FactorWeights,
  lang: Language = 'en'
) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const { jsPDF } = await import('jspdf');

  // Ensure web fonts (including Noto Sans Devanagari for Hindi) are ready before drawing
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness errors and proceed with system fallbacks
    }
  }

  const pageWidthMm = 210;
  const pageHeightMm = 297;
  const marginMm = 20;
  const contentWidthMm = pageWidthMm - marginMm * 2; // 170mm
  const SCALE = 10; // 10 px per mm -> 2100 x 2970 px (~254 DPI)

  const canvas = document.createElement('canvas');
  canvas.width = pageWidthMm * SCALE;
  canvas.height = pageHeightMm * SCALE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(SCALE, SCALE);

  // White A4 background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, pageWidthMm, pageHeightMm);

  const fontStack =
    lang === 'hi'
      ? "'Noto Sans Devanagari', 'Nirmala UI', 'Kohinoor Devanagari', 'Geist', 'Segoe UI', Arial, sans-serif"
      : "'Geist', 'Segoe UI', -apple-system, BlinkMacSystemFont, Arial, sans-serif";

  const setFont = (weight: 'normal' | 'bold', ptSize: number) => {
    const mmSize = ptSize * 0.352778;
    ctx.font = `${weight} ${mmSize}px ${fontStack}`;
  };

  // Localized date
  const localeMap: Record<Language, string> = {
    en: 'en-US',
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE',
    hi: 'hi-IN',
  };
  const dateStr = new Date().toLocaleDateString(localeMap[lang] || 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  // 1. HEADER LOGO & TITLE
  const logoSize = 8;
  const logoX = marginMm;
  const logoY = 20;

  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.roundRect(logoX, logoY, logoSize, logoSize, 2);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 0.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Center vertical divider
  ctx.beginPath();
  ctx.moveTo(logoX + 4, logoY + 1.75);
  ctx.lineTo(logoX + 4, logoY + 6.25);
  ctx.stroke();

  // Left bracket
  ctx.beginPath();
  ctx.moveTo(logoX + 3.125, logoY + 2.125);
  ctx.lineTo(logoX + 2.25, logoY + 2.125);
  ctx.quadraticCurveTo(logoX + 1.5, logoY + 2.125, logoX + 1.5, logoY + 2.875);
  ctx.lineTo(logoX + 1.5, logoY + 5.125);
  ctx.quadraticCurveTo(logoX + 1.5, logoY + 5.875, logoX + 2.25, logoY + 5.875);
  ctx.lineTo(logoX + 3.125, logoY + 5.875);
  ctx.stroke();

  // Right bracket
  ctx.beginPath();
  ctx.moveTo(logoX + 4.875, logoY + 2.125);
  ctx.lineTo(logoX + 5.75, logoY + 2.125);
  ctx.quadraticCurveTo(logoX + 6.5, logoY + 2.125, logoX + 6.5, logoY + 2.875);
  ctx.lineTo(logoX + 6.5, logoY + 5.125);
  ctx.quadraticCurveTo(logoX + 6.5, logoY + 5.875, logoX + 5.75, logoY + 5.875);
  ctx.lineTo(logoX + 4.875, logoY + 5.875);
  ctx.stroke();

  // Logo text
  setFont('bold', 16);
  ctx.fillStyle = '#111111';
  ctx.textAlign = 'left';
  ctx.fillText('RentDivider', marginMm + 11, 26.2);

  // Right-aligned report title & date
  setFont('normal', 8.5);
  ctx.fillStyle = '#666666';
  ctx.textAlign = 'right';
  ctx.fillText(t.pdfReportTitle, pageWidthMm - marginMm, 22.5);
  ctx.fillText(dateStr, pageWidthMm - marginMm, 27);

  // Divider line
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 0.4;
  ctx.beginPath();
  ctx.moveTo(marginMm, 32);
  ctx.lineTo(pageWidthMm - marginMm, 32);
  ctx.stroke();

  let currentY = 40;

  // 2. PROPERTY OVERVIEW SECTION
  setFont('bold', 13);
  ctx.fillStyle = '#111111';
  ctx.textAlign = 'left';
  const displayTitle =
    !propertyName || propertyName === 'Rent Bill' ? t.pdfCalcResults : propertyName;
  ctx.fillText(displayTitle, marginMm, currentY);

  setFont('normal', 9);
  ctx.fillStyle = '#666666';
  currentY += 5.5;

  const methodTitle =
    result.method === 'equal'
      ? t.equalSplit
      : result.method === 'size'
      ? t.roomSize
      : t.advancedPerks;

  ctx.fillText(`${t.pdfMethodLabel}: ${methodTitle}`, marginMm, currentY);
  ctx.fillText(
    `${t.pdfRoommatesLabel}: ${result.roommateResults.length}`,
    marginMm + 80,
    currentY
  );

  currentY += 10;

  // 3. OVERVIEW CARDS
  const cardWidth = 52;
  const cardHeight = 18;
  const gap = 7;

  // Base Rent Card
  ctx.fillStyle = '#f9fafb';
  ctx.fillRect(marginMm, currentY, cardWidth, cardHeight);
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 0.3;
  ctx.strokeRect(marginMm, currentY, cardWidth, cardHeight);

  setFont('normal', 7.5);
  ctx.fillStyle = '#666666';
  ctx.fillText(t.baseRent.toUpperCase(), marginMm + 4, currentY + 5.5);
  setFont('bold', 10.5);
  ctx.fillStyle = '#111111';
  ctx.fillText(formatPdfCurrency(result.totalRent, currencySymbol), marginMm + 4, currentY + 12.5);

  // Utilities Card
  const utilitiesX = marginMm + cardWidth + gap;
  ctx.fillStyle = '#f9fafb';
  ctx.fillRect(utilitiesX, currentY, cardWidth, cardHeight);
  ctx.strokeStyle = '#e5e7eb';
  ctx.strokeRect(utilitiesX, currentY, cardWidth, cardHeight);

  setFont('normal', 7.5);
  ctx.fillStyle = '#666666';
  ctx.fillText(t.pdfSharedUtilitiesCard, utilitiesX + 4, currentY + 5.5);
  setFont('bold', 10.5);
  ctx.fillStyle = '#4b5563';
  ctx.fillText(
    `+${formatPdfCurrency(result.totalUtilities, currencySymbol)}`,
    utilitiesX + 4,
    currentY + 12.5
  );

  // Grand Total Card
  const totalX = utilitiesX + cardWidth + gap;
  ctx.fillStyle = '#111111';
  ctx.fillRect(totalX, currentY, cardWidth, cardHeight);

  setFont('normal', 7.5);
  ctx.fillStyle = '#dcdcdc';
  ctx.fillText(t.pdfGrandTotalCard, totalX + 4, currentY + 5.5);
  setFont('bold', 10.5);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(formatPdfCurrency(result.grandTotal, currencySymbol), totalX + 4, currentY + 12.5);

  currentY += cardHeight + 10;

  // 4. FACTOR WEIGHTS INFO (If custom weighted split used)
  if (result.method === 'custom' && weights) {
    setFont('normal', 8);
    const weightStr = `${t.pdfWeightedFactors}: ${t.roomSize} (${weights.sqftWeight}%) • ${t.privateBath} (${weights.bathroomWeight}%) • ${t.walkInCloset} (${weights.closetWeight}%) • ${t.privateBalcony} (${weights.outdoorWeight}%) • ${t.garageSpot} (${weights.parkingWeight}%)`;
    const weightLines = wrapCanvasText(ctx, weightStr, contentWidthMm - 8);
    const boxHeight = Math.max(12, weightLines.length * 4.5 + 5);

    ctx.fillStyle = '#f9fafb';
    ctx.fillRect(marginMm, currentY, contentWidthMm, boxHeight);
    ctx.strokeStyle = '#e5e7eb';
    ctx.strokeRect(marginMm, currentY, contentWidthMm, boxHeight);

    ctx.fillStyle = '#4b5563';
    weightLines.forEach((line, i) => {
      ctx.fillText(line, marginMm + 4, currentY + 6.5 + i * 4.5);
    });

    currentY += boxHeight + 6;
  }

  // 5. ROOMMATE BREAKDOWN TABLE
  setFont('bold', 11);
  ctx.fillStyle = '#111111';
  ctx.textAlign = 'left';
  ctx.fillText(t.pdfBreakdownTitle, marginMm, currentY);
  currentY += 5.5;

  const colWidths = [40, 34, 32, 32, 32]; // Sum = 170mm
  const headers = [t.roommateCol, t.pdfRoomHeader, t.baseRent, t.utilities, t.totalCol];
  const tableStartY = currentY;
  const rowHeight = 8.5;

  // Header background
  ctx.fillStyle = '#f3f4f6';
  ctx.fillRect(marginMm, currentY, contentWidthMm, rowHeight);

  setFont('bold', 8);
  ctx.fillStyle = '#333333';

  let colX = marginMm;
  headers.forEach((h, idx) => {
    const fitted = fitCellText(ctx, h, colWidths[idx] - 4);
    if (idx >= 2) {
      ctx.textAlign = 'right';
      ctx.fillText(fitted, colX + colWidths[idx] - 2.5, currentY + 5.7);
    } else {
      ctx.textAlign = 'left';
      ctx.fillText(fitted, colX + 2.5, currentY + 5.7);
    }
    colX += colWidths[idx];
  });

  ctx.strokeStyle = '#d1d5db';
  ctx.lineWidth = 0.3;
  ctx.beginPath();
  ctx.moveTo(marginMm, currentY + rowHeight);
  ctx.lineTo(marginMm + contentWidthMm, currentY + rowHeight);
  ctx.stroke();

  currentY += rowHeight;

  // Table Rows
  result.roommateResults.forEach((r, rowIdx) => {
    if (rowIdx % 2 === 1) {
      ctx.fillStyle = '#f9fafb';
      ctx.fillRect(marginMm, currentY, contentWidthMm, rowHeight);
    }

    setFont('normal', 8.5);
    ctx.fillStyle = '#333333';
    colX = marginMm;

    // Roommate Name
    ctx.textAlign = 'left';
    ctx.fillText(fitCellText(ctx, r.name, colWidths[0] - 4), colX + 2.5, currentY + 5.7);
    colX += colWidths[0];

    // Room Name
    ctx.fillText(fitCellText(ctx, r.roomName, colWidths[1] - 4), colX + 2.5, currentY + 5.7);
    colX += colWidths[1];

    // Base Rent
    ctx.textAlign = 'right';
    ctx.fillText(
      formatPdfCurrency(r.rentShare, currencySymbol),
      colX + colWidths[2] - 2.5,
      currentY + 5.7
    );
    colX += colWidths[2];

    // Utilities
    ctx.fillText(
      formatPdfCurrency(r.utilityShare, currencySymbol),
      colX + colWidths[3] - 2.5,
      currentY + 5.7
    );
    colX += colWidths[3];

    // Total Share
    setFont('bold', 8.5);
    ctx.fillText(
      formatPdfCurrency(r.totalShare, currencySymbol),
      colX + colWidths[4] - 2.5,
      currentY + 5.7
    );

    ctx.strokeStyle = '#f3f4f6';
    ctx.beginPath();
    ctx.moveTo(marginMm, currentY + rowHeight);
    ctx.lineTo(marginMm + contentWidthMm, currentY + rowHeight);
    ctx.stroke();

    currentY += rowHeight;
  });

  // Totals Row
  ctx.fillStyle = '#f3f4f6';
  ctx.fillRect(marginMm, currentY, contentWidthMm, rowHeight);

  setFont('bold', 8.5);
  ctx.fillStyle = '#111111';
  colX = marginMm;

  ctx.textAlign = 'left';
  ctx.fillText(t.totalCol, colX + 2.5, currentY + 5.7);

  colX += colWidths[0] + colWidths[1];
  ctx.textAlign = 'right';
  ctx.fillText(
    formatPdfCurrency(result.totalRent, currencySymbol),
    colX + colWidths[2] - 2.5,
    currentY + 5.7
  );

  colX += colWidths[2];
  ctx.fillText(
    formatPdfCurrency(result.totalUtilities, currencySymbol),
    colX + colWidths[3] - 2.5,
    currentY + 5.7
  );

  colX += colWidths[3];
  ctx.fillText(
    formatPdfCurrency(result.grandTotal, currencySymbol),
    colX + colWidths[4] - 2.5,
    currentY + 5.7
  );

  currentY += rowHeight;

  // Outer table border
  ctx.strokeStyle = '#d1d5db';
  ctx.lineWidth = 0.3;
  ctx.strokeRect(marginMm, tableStartY, contentWidthMm, currentY - tableStartY);

  currentY += 12;

  // 6. CALCULATION EXPLANATION
  setFont('bold', 10);
  ctx.fillStyle = '#111111';
  ctx.textAlign = 'left';
  ctx.fillText(t.pdfSplitExplanation, marginMm, currentY);
  currentY += 5.5;

  setFont('normal', 8);
  ctx.fillStyle = '#666666';

  const maxExplanationY = pageHeightMm - 24;
  for (const r of result.roommateResults) {
    const lines = wrapCanvasText(ctx, `•  ${r.name}: ${r.explanation}`, contentWidthMm);
    for (const line of lines) {
      if (currentY > maxExplanationY) break;
      ctx.fillText(line, marginMm, currentY);
      currentY += 4.3;
    }
  }

  // 7. FOOTER
  setFont('normal', 8);
  ctx.fillStyle = '#9ca3af';
  ctx.textAlign = 'center';
  ctx.fillText(t.pdfFooter, pageWidthMm / 2, pageHeightMm - 15);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  doc.addImage(canvas, 'PNG', 0, 0, pageWidthMm, pageHeightMm, undefined, 'FAST');
  doc.save(t.pdfFilename || 'RENT SPLIT REPORT.pdf');
}
