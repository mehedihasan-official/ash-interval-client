// Date formatting helpers for the booking flow.
//
// A yyyy-mm-dd string coming from an <input type="date"> is a date-only
// value with no timezone. Keep its calendar components in UTC and format
// in UTC so the displayed day cannot shift with the viewer's timezone.

/** Parse a yyyy-mm-dd (or ISO-like) value without applying a timezone. */
export const parseIsoDateOnly = (iso: string): Date | null => {
  if (!iso) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) {
    const fallback = new Date(iso);
    return Number.isNaN(fallback.getTime()) ? null : fallback;
  }
  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText) - 1;
  const day = Number(dayText);
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  date.setUTCHours(0, 0, 0, 0);
  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
};

/**
 * Format a yyyy-mm-dd string for display without timezone drift.
 * Returns "-" for anything unparseable so callers don't need a null check.
 */
export const formatIsoDate = (
  iso: string,
  options?: Intl.DateTimeFormatOptions,
  locale?: string,
): string => {
  const date = parseIsoDateOnly(iso);
  if (!date) return "-";
  return date.toLocaleDateString(locale, { ...options, timeZone: "UTC" });
};

/** Return the user's current local calendar date in yyyy-mm-dd form. */
export const getLocalIsoDate = (date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
