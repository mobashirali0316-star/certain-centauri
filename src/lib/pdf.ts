import type { CalculationResult, FactorWeights } from './calculator';
import { formatCurrency } from './utils';

export function formatPdfCurrency(amount: number, symbol: string): string {
  return formatCurrency(amount, symbol);
}

/**
 * Generates and downloads a clean, professional, A4-sized PDF report of the rent split calculations.
 */
export async function downloadPDF(
  propertyName: string,
  result: CalculationResult,
  currencySymbol: string = '$',
  weights?: FactorWeights
) {
  // Dynamic import to prevent SSR build issues in Astro
  const { jsPDF } = await import('jspdf');

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2); // 170mm

  // Helper: Format Date
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  // 1. HEADER LOGO & TITLE
  // Draw the brand logo vectorially
  const logoSize = 8;
  const logoX = margin;
  const logoY = 20;

  // Background rounded rect
  doc.setFillColor(17, 17, 17); // Dark Charcoal/Black
  doc.roundedRect(logoX, logoY, logoSize, logoSize, 2, 2, 'F');

  // Divider and brackets style
  doc.setDrawColor(255, 255, 255); // White
  doc.setLineWidth(0.6); // Scale of stroke-width 38 from 512px viewbox
  doc.setLineCap('round');
  doc.setLineJoin('round');

  // Center vertical divider line
  doc.line(logoX + 4, logoY + 1.75, logoX + 4, logoY + 6.25);

  // Left bracket path
  doc.moveTo(logoX + 3.125, logoY + 2.125);
  doc.lineTo(logoX + 2.25, logoY + 2.125);
  doc.curveTo(logoX + 1.83578, logoY + 2.125, logoX + 1.5, logoY + 2.46078, logoX + 1.5, logoY + 2.875);
  doc.lineTo(logoX + 1.5, logoY + 5.125);
  doc.curveTo(logoX + 1.5, logoY + 5.53922, logoX + 1.83578, logoY + 5.875, logoX + 2.25, logoY + 5.875);
  doc.lineTo(logoX + 3.125, logoY + 5.875);
  doc.stroke();

  // Right bracket path
  doc.moveTo(logoX + 4.875, logoY + 2.125);
  doc.lineTo(logoX + 5.75, logoY + 2.125);
  doc.curveTo(logoX + 6.16422, logoY + 2.125, logoX + 6.5, logoY + 2.46078, logoX + 6.5, logoY + 2.875);
  doc.lineTo(logoX + 6.5, logoY + 5.125);
  doc.curveTo(logoX + 6.5, logoY + 5.53922, logoX + 6.16422, logoY + 5.875, logoX + 5.75, logoY + 5.875);
  doc.lineTo(logoX + 4.875, logoY + 5.875);
  doc.stroke();
  
  // Logo text
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(17, 17, 17);
  doc.text('RentDivider', margin + 11, 26.5);

  // Right-aligned report details
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(102, 102, 102); // Muted gray
  doc.text('RENT SPLIT REPORT', pageWidth - margin, 22.5, { align: 'right' });
  doc.text(dateStr, pageWidth - margin, 27, { align: 'right', charSpace: 0 });

  // Divider Line
  doc.setDrawColor(229, 231, 235); // Light Gray Border
  doc.setLineWidth(0.4);
  doc.line(margin, 32, pageWidth - margin, 32);

  let currentY = 40;

  // 2. PROPERTY OVERVIEW SECTION
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(17, 17, 17);
  doc.text(propertyName || 'Rent Calculation Results', margin, currentY);
  
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(102, 102, 102);
  currentY += 5;

  const methodTitle =
    result.method === 'equal'
      ? 'Equal Split'
      : result.method === 'size'
      ? 'Room Size Split'
      : 'Multi-Factor Weighted Split';

  doc.text(`Method: ${methodTitle}`, margin, currentY);
  doc.text(`Roommates: ${result.roommateResults.length} Roommates`, margin + 80, currentY, { charSpace: 0 });

  currentY += 10;

  // 3. OVERVIEW CARDS (Rent, Utilities, Grand Total)
  const cardWidth = 52;
  const cardHeight = 18;
  const gap = 7;

  // Base Rent Card
  doc.setFillColor(249, 250, 251); // #F9FAFB
  doc.rect(margin, currentY, cardWidth, cardHeight, 'F');
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, currentY, cardWidth, cardHeight, 'S');

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(102, 102, 102);
  doc.text('BASE RENT', margin + 4, currentY + 5.5);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10.5); // slightly smaller to handle USD $ prefix safely
  doc.setTextColor(17, 17, 17);
  doc.text(formatPdfCurrency(result.totalRent, currencySymbol), margin + 4, currentY + 12, { charSpace: 0 });

  // Utilities Card
  const utilitiesX = margin + cardWidth + gap;
  doc.setFillColor(249, 250, 251);
  doc.rect(utilitiesX, currentY, cardWidth, cardHeight, 'F');
  doc.rect(utilitiesX, currentY, cardWidth, cardHeight, 'S');

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(102, 102, 102);
  doc.text('SHARED UTILITIES', utilitiesX + 4, currentY + 5.5);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(102, 102, 102);
  doc.text(`+${formatPdfCurrency(result.totalUtilities, currencySymbol)}`, utilitiesX + 4, currentY + 12, { charSpace: 0 });

  // Grand Total Card
  const totalX = utilitiesX + cardWidth + gap;
  doc.setFillColor(17, 17, 17); // Dark highlight
  doc.rect(totalX, currentY, cardWidth, cardHeight, 'F');

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(220, 220, 220);
  doc.text('GRAND TOTAL', totalX + 4, currentY + 5.5);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text(formatPdfCurrency(result.grandTotal, currencySymbol), totalX + 4, currentY + 12, { charSpace: 0 });

  currentY += cardHeight + 10;

  // 4. FACTOR WEIGHTS INFO (If custom weighted split used)
  if (result.method === 'custom' && weights) {
    doc.setFillColor(249, 250, 251);
    doc.rect(margin, currentY, contentWidth, 12, 'F');
    doc.setDrawColor(229, 231, 235);
    doc.rect(margin, currentY, contentWidth, 12, 'S');

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(75, 85, 99);
    
    const weightStr = `Weighted Factors: Room Size (${weights.sqftWeight}%) • Private Bath (${weights.bathroomWeight}%) • Walk-in Closet (${weights.closetWeight}%) • Balcony (${weights.outdoorWeight}%) • Garage Spot (${weights.parkingWeight}%)`;
    doc.text(weightStr, margin + 4, currentY + 7.5, { charSpace: 0 });
    
    currentY += 18;
  }

  // 5. ROOMMATE BREAKDOWN TABLE
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(17, 17, 17);
  doc.text('Roommate Share Breakdown', margin, currentY);
  currentY += 6;

  // Table Columns Widths (Total: 170mm)
  const colWidths = [40, 30, 33, 33, 34]; 
  const headers = ['Roommate', 'Room / Bedroom', 'Base Rent', 'Utilities', 'Total Share'];

  // Header background
  doc.setFillColor(243, 244, 246); // #F3F4F6
  doc.rect(margin, currentY, contentWidth, 8, 'F');
  
  // Header text
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 51, 51);
  
  let colX = margin;
  headers.forEach((h, idx) => {
    if (idx >= 2) {
      // Right-aligned column
      doc.text(h, colX + colWidths[idx] - 2, currentY + 5.5, { align: 'right' });
    } else {
      doc.text(h, colX + 2, currentY + 5.5);
    }
    colX += colWidths[idx];
  });
  
  doc.setDrawColor(209, 213, 219);
  doc.setLineWidth(0.3);
  doc.line(margin, currentY + 8, margin + contentWidth, currentY + 8);
  
  currentY += 8;

  // Render Table Rows
  result.roommateResults.forEach((r, rowIdx) => {
    // Alternating background colors
    if (rowIdx % 2 === 1) {
      doc.setFillColor(249, 250, 251);
      doc.rect(margin, currentY, contentWidth, 8, 'F');
    }
    
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 51, 51);

    colX = margin;
    
    // Roommate Name
    doc.text(r.name, colX + 2, currentY + 5.5);
    colX += colWidths[0];

    // Room Name
    doc.text(r.roomName, colX + 2, currentY + 5.5);
    colX += colWidths[1];

    // Base Rent
    doc.text(formatPdfCurrency(r.rentShare, currencySymbol), colX + colWidths[2] - 2, currentY + 5.5, { align: 'right', charSpace: 0 });
    colX += colWidths[2];

    // Utilities
    doc.text(formatPdfCurrency(r.utilityShare, currencySymbol), colX + colWidths[3] - 2, currentY + 5.5, { align: 'right', charSpace: 0 });
    colX += colWidths[3];

    // Total Share
    doc.setFont('Helvetica', 'bold');
    doc.text(formatPdfCurrency(r.totalShare, currencySymbol), colX + colWidths[4] - 2, currentY + 5.5, { align: 'right', charSpace: 0 });
    
    // Separator line
    doc.setDrawColor(243, 244, 246);
    doc.line(margin, currentY + 8, margin + contentWidth, currentY + 8);
    
    currentY += 8;
  });

  // Totals Row
  doc.setFillColor(243, 244, 246);
  doc.rect(margin, currentY, contentWidth, 8, 'F');
  
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(17, 17, 17);
  
  colX = margin;
  doc.text('Total', colX + 2, currentY + 5.5);
  
  colX += colWidths[0] + colWidths[1];
  doc.text(formatPdfCurrency(result.totalRent, currencySymbol), colX + colWidths[2] - 2, currentY + 5.5, { align: 'right', charSpace: 0 });
  
  colX += colWidths[2];
  doc.text(formatPdfCurrency(result.totalUtilities, currencySymbol), colX + colWidths[3] - 2, currentY + 5.5, { align: 'right', charSpace: 0 });
  
  colX += colWidths[3];
  doc.text(formatPdfCurrency(result.grandTotal, currencySymbol), colX + colWidths[4] - 2, currentY + 5.5, { align: 'right', charSpace: 0 });

  // Border around table
  doc.setDrawColor(209, 213, 219);
  doc.rect(margin, currentY - (result.roommateResults.length * 8) - 8, contentWidth, (result.roommateResults.length * 8) + 16, 'S');

  currentY += 20;

  // 6. CALCULATION EXPLANATION
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Split Explanation', margin, currentY);
  currentY += 5;

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(102, 102, 102);

  result.roommateResults.forEach((r) => {
    const splitExplanation: string[] = doc.splitTextToSize(`•  ${r.name}: ${r.explanation}`, contentWidth);
    splitExplanation.forEach((line) => {
      doc.text(line, margin, currentY, { charSpace: 0 });
      currentY += 4;
    });
  });

  // 7. FOOTER
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  doc.text('Calculated fairly using RentDivider (rentdivider.com) — Zero arguments, fair splitting. ✨', pageWidth / 2, pageHeight - 15, { align: 'center' });

  // Save the PDF
  const filename = `${propertyName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-rent-split.pdf`;
  doc.save(filename);
}
