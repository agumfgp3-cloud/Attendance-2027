export const MONTH_OPTIONS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export function isSunday(year: number, monthNumber: number, day: number): boolean {
  return new Date(Date.UTC(year, monthNumber - 1, day)).getUTCDay() === 0;
}