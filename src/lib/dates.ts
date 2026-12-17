const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * `2026-07` → `Jul 2026`. Parsed by hand rather than through `Date`, which
 * would read the string as UTC midnight and can shift the month in a time
 * zone west of Greenwich.
 */
export function formatMonth(yyyyMm: string): string {
  const [year, month] = yyyyMm.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}
