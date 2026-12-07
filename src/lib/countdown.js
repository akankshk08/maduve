const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/** Splits the time left until `target` into days/hours/minutes/seconds (never negative). */
export function getTimeLeft(target, now = Date.now()) {
  const diff = Math.max(0, target.getTime() - now)
  return {
    done: diff === 0,
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MINUTE),
    seconds: Math.floor((diff % MINUTE) / SECOND),
  }
}
