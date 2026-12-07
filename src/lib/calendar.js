import { toInstant } from './dates.js'

/** 2027-06-12T14:00:00.000Z -> 20270612T140000Z */
function toCalStamp(date) {
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '')
}

/** Escapes text for an iCalendar property value (RFC 5545 §3.3.11). */
export function escapeIcs(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/([,;])/g, '\\$1')
}

/** Folds lines longer than 75 octets, as the iCalendar spec requires. */
function foldLine(line) {
  const out = []
  let rest = line
  while (rest.length > 74) {
    out.push(rest.slice(0, 74))
    rest = ' ' + rest.slice(74)
  }
  out.push(rest)
  return out.join('\r\n')
}

export function buildEvent(details) {
  const start = toInstant(details.weddingDate, details.weddingTime, details.utcOffset)
  const end = toInstant(details.receptionDate, details.receptionEndTime, details.utcOffset)
  return {
    title: `Wedding of ${details.brideName} & ${details.groomName}`,
    start,
    end: end > start ? end : new Date(start.getTime() + 6 * 3600 * 1000),
    location: `${details.ceremonyVenue}, ${details.ceremonyAddress}`,
    description: `Ceremony at ${details.ceremonyVenue}. Reception to follow at ${details.receptionVenue}.`,
  }
}

export function buildIcs(event, now = new Date()) {
  const uid = `${toCalStamp(event.start)}-${event.title.replace(/[^a-z0-9]/gi, '').toLowerCase()}@wedding-invitation`
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toCalStamp(now)}`,
    `DTSTART:${toCalStamp(event.start)}`,
    `DTEND:${toCalStamp(event.end)}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    `LOCATION:${escapeIcs(event.location)}`,
    `DESCRIPTION:${escapeIcs(event.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.map(foldLine).join('\r\n') + '\r\n'
}

export function googleCalendarUrl(event) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${toCalStamp(event.start)}/${toCalStamp(event.end)}`,
    location: event.location,
    details: event.description,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

/** Triggers a download of the .ics file (works on iOS, Android and desktop). */
export function downloadIcs(event, filename = 'wedding.ics') {
  const blob = new Blob([buildIcs(event)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
