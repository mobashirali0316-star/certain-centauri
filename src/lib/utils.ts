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

/**
 * Formats results into a clean, markdown/plain-text summary ready for WhatsApp / iMessage / Slack.
 */
export function generateTextSummary(
  propertyName: string,
  result: CalculationResult,
  currencySymbol: string = '$'
): string {
  const methodTitle =
    result.method === 'equal'
      ? 'Equal Split'
      : result.method === 'size'
      ? 'Room Size Split'
      : 'Multi-Factor Weighted Split';

  let text = `🏠 *RENT SPLIT SUMMARY*\n`;
  text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  text += `Method: ${methodTitle}\n`;
  text += `Base Rent: ${formatCurrency(result.totalRent, currencySymbol)}\n`;
  if (result.totalUtilities > 0) {
    text += `Utilities: ${formatCurrency(result.totalUtilities, currencySymbol)}\n`;
  }
  text += `Grand Total: ${formatCurrency(result.grandTotal, currencySymbol)}\n\n`;
  text += `👥 *ROOMMATE BREAKDOWN:*\n`;

  result.roommateResults.forEach((r, idx) => {
    text += `\n${idx + 1}. *${r.name}* (${r.roomName})\n`;
    text += `   • Rent: ${formatCurrency(r.rentShare, currencySymbol)} (${r.percentageOfRent.toFixed(1)}%)\n`;
    if (result.totalUtilities > 0) {
      text += `   • Utilities: ${formatCurrency(r.utilityShare, currencySymbol)}\n`;
    }
    text += `   👉 *Total Monthly: ${formatCurrency(r.totalShare, currencySymbol)}*\n`;
  });

  text += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  text += `Calculated fairly via RentDivider (rentdivider.com) ✨`;

  return text;
}

/**
 * Downloads calculation results as a CSV file.
 */
export function downloadCSV(
  propertyName: string,
  result: CalculationResult,
  currencySymbol: string = '$'
) {
  let csv = `Roommate Name,Room Name,Rent Share (${currencySymbol}),Utility Share (${currencySymbol}),Total Share (${currencySymbol}),Percentage of Rent\n`;

  result.roommateResults.forEach(r => {
    csv += `"${r.name}","${r.roomName}",${r.rentShare.toFixed(2)},${r.utilityShare.toFixed(2)},${r.totalShare.toFixed(2)},${r.percentageOfRent.toFixed(2)}%\n`;
  });

  csv += `\nTotal Rent,${result.totalRent.toFixed(2)}\n`;
  csv += `Total Utilities,${result.totalUtilities.toFixed(2)}\n`;
  csv += `Grand Total,${result.grandTotal.toFixed(2)}\n`;

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${propertyName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-rent-split.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
