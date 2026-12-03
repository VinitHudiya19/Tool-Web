/**
 * Calendar arithmetic.
 *
 * Dates are handled as plain year/month/day triples rather than Date objects
 * wherever possible. A Date carries a time and a timezone, and subtracting two
 * of them across a daylight-saving boundary gives 23 or 25 hours — which is
 * how age calculators end up one day out for people born in spring.
 */

export interface PlainDate {
  year: number;
  month: number;
  day: number;
}

/** Parses YYYY-MM-DD without letting the timezone shift the day. */
export function parsePlainDate(value: string): PlainDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12) return null;
  if (day < 1 || day > daysInMonth(year, month)) return null;

  return { year, month, day };
}

export function todayPlain(): PlainDate {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

export function formatPlainDate({ year, month, day }: PlainDate): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/** Days since 1 January 1970, computed without timezones. */
function toDayNumber({ year, month, day }: PlainDate): number {
  // Howard Hinnant's civil-from-days algorithm, reversed.
  const shiftedYear = month <= 2 ? year - 1 : year;
  const era = Math.floor(shiftedYear / 400);
  const yearOfEra = shiftedYear - era * 400;
  const dayOfYear =
    Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + day - 1;
  const dayOfEra =
    yearOfEra * 365 +
    Math.floor(yearOfEra / 4) -
    Math.floor(yearOfEra / 100) +
    dayOfYear;

  return era * 146097 + dayOfEra - 719468;
}

export function compareDates(a: PlainDate, b: PlainDate): number {
  return toDayNumber(a) - toDayNumber(b);
}

export function daysBetween(from: PlainDate, to: PlainDate): number {
  return toDayNumber(to) - toDayNumber(from);
}

export interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  totalHours: number;
  /** Days until the next birthday, 0 when today is the birthday. */
  daysToNextBirthday: number;
  nextBirthday: PlainDate;
  /** Day of the week the person was born. */
  bornOn: string;
}

const WEEKDAYS = [
  "Thursday", // day 0 (1 Jan 1970) was a Thursday
  "Friday",
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
];

export function weekdayOf(date: PlainDate): string {
  const day = toDayNumber(date);
  // Modulo that stays positive for dates before 1970.
  return WEEKDAYS[((day % 7) + 7) % 7];
}

/** Returns the monthly anniversary, clamping to the last day of a shorter month. */
function monthAnniversary(birth: PlainDate, count: number): PlainDate {
  const offset = birth.month - 1 + count;
  const year = birth.year + Math.floor(offset / 12);
  const month = offset % 12 + 1;
  return { year, month, day: Math.min(birth.day, daysInMonth(year, month)) };
}

/** Counts completed calendar months and the days since the latest anniversary. */
export function calculateAge(
  birth: PlainDate,
  reference: PlainDate = todayPlain(),
): AgeBreakdown | null {
  if (compareDates(birth, reference) > 0) return null;

  let totalMonths = (reference.year - birth.year) * 12 + reference.month - birth.month;
  if (compareDates(monthAnniversary(birth, totalMonths), reference) > 0) {
    totalMonths -= 1;
  }

  const anniversary = monthAnniversary(birth, totalMonths);
  const years = Math.floor(totalMonths / 12);
  const birthdayThisYear = monthAnniversary(birth, (reference.year - birth.year) * 12);
  const nextBirthday = compareDates(birthdayThisYear, reference) >= 0
    ? birthdayThisYear
    : monthAnniversary(birth, (reference.year - birth.year + 1) * 12);
  const totalDays = daysBetween(birth, reference);

  return {
    years,
    months: totalMonths % 12,
    days: daysBetween(anniversary, reference),
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    totalMonths,
    totalHours: totalDays * 24,
    daysToNextBirthday: daysBetween(reference, nextBirthday),
    nextBirthday,
    bornOn: weekdayOf(birth),
  };
}
