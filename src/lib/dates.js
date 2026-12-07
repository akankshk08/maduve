/**
 * Date helpers. Wedding dates are stored as plain "YYYY-MM-DD" + "HH:MM" in venue
 * local time, so we format them without converting to the guest's time zone.
 */
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/
const OFFSET_RE = /^[+-](0\d|1[0-4]):([0-5]\d)$/

export function parseDate(date) {
  const m = DATE_RE.exec(date)
  if (!m) throw new Error(`Invalid date "${date}" — use YYYY-MM-DD`)
  return { year: +m[1], month: +m[2], day: +m[3] }
}

export function parseTime(time) {
  const m = TIME_RE.exec(time)
  if (!m) throw new Error(`Invalid time "${time}" — use 24-hour HH:MM`)
  return { hours: +m[1], minutes: +m[2] }
}

/** Absolute moment for a venue-local date/time, e.g. 2027-06-12T16:00:00+02:00 */
export function toInstant(date, time, utcOffset) {
  parseDate(date)
  parseTime(time)
  if (!OFFSET_RE.test(utcOffset)) throw new Error(`Invalid UTC offset "${utcOffset}" — use ±HH:MM`)
  return new Date(`${date}T${time}:00${utcOffset}`)
}

function utcDate(date) {
  const { year, month, day } = parseDate(date)
  return new Date(Date.UTC(year, month - 1, day, 12))
}

/** "Saturday, 12 June 2027" (built from parts so every browser shows the same text) */
export function formatLongDate(date, locale = 'en-GB') {
  const d = utcDate(date)
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(d)
  return `${weekday}, ${formatShortDate(date, locale)}`
}

/** "12 . 06 . 2027" */
export function formatDotDate(date) {
  const { year, month, day } = parseDate(date)
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(day)} . ${pad(month)} . ${year}`
}

/** "1 May 2027" */
export function formatShortDate(date, locale = 'en-GB') {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate(date))
}

/** "16:00" -> "4:00 PM" */
export function formatTime(time) {
  const { hours, minutes } = parseTime(time)
  const suffix = hours < 12 ? 'AM' : 'PM'
  const h12 = hours % 12 === 0 ? 12 : hours % 12
  return `${h12}:${String(minutes).padStart(2, '0')} ${suffix}`
}
