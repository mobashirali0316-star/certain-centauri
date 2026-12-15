import type { CalculationResult, RoommateResult } from './calculator';

export function formatCurrency(amount: number, symbol: string = '$'): string {
  if (isNaN(amount) || !isFinite(amount)) return `${symbol}0.00`;
  const formattedVal = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${symbol}${formattedVal}`;
}

export function formatPercent(value: number): string {
  if (isNaN(value) || !isFinite(value)) return '0.0%';
  return `${value.toFixed(1)}%`;
}

export interface SummaryLabels {
  header?: string;
  methodLabel?: string;
  equalSplit?: string;
  roomSize?: string;
  advancedPerks?: string;
  baseRent?: string;
  utilities?: string;
  grandTotal?: string;
  breakdownHeader?: string;
  rentLabel?: string;
  totalMonthlyLabel?: string;
  footer?: string;
}

/**
 * Formats results into a clean, markdown/plain-text summary ready for WhatsApp / iMessage / Slack.
 */
export function generateTextSummary(
  propertyName: string,
  result: CalculationResult,
  currencySymbol: string = '$',
  labels?: SummaryLabels
): string {
  const methodTitle =
    result.method === 'equal'
      ? (labels?.equalSplit || 'Equal Split')
      : result.method === 'size'
      ? (labels?.roomSize || 'Room Size Split')
      : (labels?.advancedPerks || 'Multi-Factor Weighted Split');

  let text = `🏠 *${labels?.header || 'RENT SPLIT SUMMARY'}*\n`;
  text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  text += `${labels?.methodLabel || 'Method'}: ${methodTitle}\n`;
  text += `${labels?.baseRent || 'Base Rent'}: ${formatCurrency(result.totalRent, currencySymbol)}\n`;
  if (result.totalUtilities > 0) {
    text += `${labels?.utilities || 'Utilities'}: ${formatCurrency(result.totalUtilities, currencySymbol)}\n`;
  }
  text += `${labels?.grandTotal || 'Grand Total'}: ${formatCurrency(result.grandTotal, currencySymbol)}\n\n`;
  text += `👥 *${labels?.breakdownHeader || 'ROOMMATE BREAKDOWN:'}*\n`;

  result.roommateResults.forEach((r, idx) => {
    text += `\n${idx + 1}. *${r.name}* (${r.roomName})\n`;
    text += `   • ${labels?.rentLabel || 'Rent'}: ${formatCurrency(r.rentShare, currencySymbol)} (${r.percentageOfRent.toFixed(1)}%)\n`;
    if (result.totalUtilities > 0) {
      text += `   • ${labels?.utilities || 'Utilities'}: ${formatCurrency(r.utilityShare, currencySymbol)}\n`;
    }
    text += `   👉 *${labels?.totalMonthlyLabel || 'Total Monthly'}: ${formatCurrency(r.totalShare, currencySymbol)}*\n`;
  });

  text += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  text += `${labels?.footer || 'Calculated fairly via RentDivider (rentdivider.com)'} ✨`;

  return text;
}

export interface CsvLabels {
  roommateCol?: string;
  roomCol?: string;
  rentShareCol?: string;
  utilShareCol?: string;
  totalShareCol?: string;
  pctCol?: string;
  totalRent?: string;
  totalUtil?: string;
  grandTotal?: string;
}

/**
 * Downloads calculation results as a CSV file.
 */
export function downloadCSV(
  propertyName: string,
  result: CalculationResult,
  currencySymbol: string = '$',
  labels?: CsvLabels
) {
  let csv = `${labels?.roommateCol || 'Roommate Name'},${labels?.roomCol || 'Room Name'},${labels?.rentShareCol || 'Rent Share'} (${currencySymbol}),${labels?.utilShareCol || 'Utility Share'} (${currencySymbol}),${labels?.totalShareCol || 'Total Share'} (${currencySymbol}),${labels?.pctCol || 'Percentage of Rent'}\n`;

  const esc = (val: string) => `"${String(val).replace(/"/g, '""')}"`;

  result.roommateResults.forEach(r => {
    csv += `${esc(r.name)},${esc(r.roomName)},${r.rentShare.toFixed(2)},${r.utilityShare.toFixed(2)},${r.totalShare.toFixed(2)},${r.percentageOfRent.toFixed(2)}%\n`;
  });

  csv += `\n${esc(labels?.totalRent || 'Total Rent')},${result.totalRent.toFixed(2)}\n`;
  csv += `${esc(labels?.totalUtil || 'Total Utilities')},${result.totalUtilities.toFixed(2)}\n`;
  csv += `${esc(labels?.grandTotal || 'Grand Total')},${result.grandTotal.toFixed(2)}\n`;

  // Prepend UTF-8 BOM (\uFEFF) so Excel and spreadsheet apps render Devanagari, accented Latin, and currency symbols cleanly
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  const safeSlug = propertyName.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || 'rent-split';
  link.setAttribute('download', `${safeSlug}-rent-split.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
