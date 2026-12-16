/**
 * Format an integer amount in paisa (1 PKR = 100 paisa) into a display string
 * in Pakistani Rupees (e.g., 450000 -> "Rs. 4,500").
 */
export function formatPKR(paisa: number): string {
  if (!Number.isFinite(paisa)) {
    return "Rs. 0";
  }

  const roundedPaisa = Math.round(paisa);
  const isNegative = roundedPaisa < 0;
  const absPaisa = Math.abs(roundedPaisa);
  const rupees = absPaisa / 100;
  const hasSubUnits = absPaisa % 100 !== 0;

  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: hasSubUnits ? 2 : 0,
    maximumFractionDigits: hasSubUnits ? 2 : 0,
  }).format(rupees);

  return isNegative ? `-Rs. ${formatted}` : `Rs. ${formatted}`;
}
