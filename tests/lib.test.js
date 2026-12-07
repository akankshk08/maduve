import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { formatDotDate, formatLongDate, formatTime, toInstant } from '../src/lib/dates.js'
import { getTimeLeft } from '../src/lib/countdown.js'
import { mapsUrl, normalizePhone, whatsappMessageUrl } from '../src/lib/links.js'
import { buildEvent, buildIcs, escapeIcs, googleCalendarUrl } from '../src/lib/calendar.js'
import { composeRsvpMessage, validateRsvp } from '../src/lib/rsvp.js'
import { weddingDetails } from '../src/config/wedding.js'
import { securityHeaders } from '../security-headers.js'

describe('dates', () => {
  it('builds an absolute instant from venue-local time', () => {
    expect(toInstant('2027-06-12', '16:00', '+02:00').toISOString()).toBe('2027-06-12T14:00:00.000Z')
  })
  it('rejects malformed input', () => {
    expect(() => toInstant('12/06/2027', '16:00', '+02:00')).toThrow()
    expect(() => toInstant('2027-06-12', '4pm', '+02:00')).toThrow()
    expect(() => toInstant('2027-06-12', '16:00', 'CET')).toThrow()
  })
  it('formats for display without time-zone drift', () => {
    expect(formatLongDate('2027-06-12')).toBe('Saturday, 12 June 2027')
    expect(formatDotDate('2027-06-12')).toBe('12 . 06 . 2027')
    expect(formatTime('16:00')).toBe('4:00 PM')
    expect(formatTime('00:30')).toBe('12:30 AM')
    expect(formatTime('12:05')).toBe('12:05 PM')
  })
})

describe('countdown', () => {
  const target = new Date('2027-06-12T14:00:00Z')
  it('splits the remaining time', () => {
    const now = target.getTime() - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000
    expect(getTimeLeft(target, now)).toEqual({ done: false, days: 2, hours: 3, minutes: 4, seconds: 5 })
  })
  it('never goes negative after the date', () => {
    expect(getTimeLeft(target, target.getTime() + 1e6)).toEqual({
      done: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    })
  })
})

describe('links', () => {
  it('encodes addresses and messages', () => {
    expect(mapsUrl('Via Roma 1, Firenze & Co')).toBe(
      'https://www.google.com/maps/search/?api=1&query=Via%20Roma%201%2C%20Firenze%20%26%20Co',
    )
    expect(normalizePhone('+39 (055) 123-4567')).toBe('390551234567')
    expect(normalizePhone('0039 055')).toBe('39055')
    expect(whatsappMessageUrl('+39 1', 'Hi & bye')).toBe('https://wa.me/391?text=Hi%20%26%20bye')
    expect(whatsappMessageUrl('', 'x')).toBe('https://wa.me/?text=x')
  })
})

describe('calendar', () => {
  const event = buildEvent(weddingDetails)
  it('creates a valid iCalendar file', () => {
    const ics = buildIcs(event, new Date('2026-01-01T00:00:00Z'))
    expect(ics).toMatch(/^BEGIN:VCALENDAR\r\n/)
    expect(ics).toContain('DTSTART:20270612T140000Z')
    expect(ics).toContain('END:VEVENT\r\nEND:VCALENDAR\r\n')
    for (const line of ics.split('\r\n')) expect(line.length).toBeLessThanOrEqual(75)
  })
  it('escapes special characters', () => {
    expect(escapeIcs('a,b;c\\d\ne')).toBe('a\\,b\\;c\\\\d\\ne')
  })
  it('builds a Google Calendar link', () => {
    expect(googleCalendarUrl(event)).toContain('dates=20270612T140000Z%2F')
  })
  it('ends after it starts', () => {
    expect(event.end.getTime()).toBeGreaterThan(event.start.getTime())
  })
})

describe('rsvp', () => {
  it('requires a name and an answer', () => {
    expect(validateRsvp({ name: ' ', attending: '' }, 4)).toMatchObject({
      name: expect.any(String),
      attending: expect.any(String),
    })
  })
  it('limits guests and lengths', () => {
    expect(validateRsvp({ name: 'Ann', attending: 'yes', guests: 9 }, 4).guests).toBeTruthy()
    expect(validateRsvp({ name: 'x'.repeat(81), attending: 'no' }, 4).name).toBeTruthy()
    expect(validateRsvp({ name: 'Ann', attending: 'no', message: 'x'.repeat(301) }, 4).message).toBeTruthy()
    expect(validateRsvp({ name: 'Ann', attending: 'yes', guests: '2' }, 4)).toEqual({})
  })
  it('composes a friendly message', () => {
    const msg = composeRsvpMessage({ name: 'Ann', attending: 'yes', guests: '1', message: 'Yay' }, 'S & L')
    expect(msg).toContain('1 guest.')
    expect(msg).toContain('Yay')
  })
})

describe('config', () => {
  it('has valid wedding dates and times', () => {
    const d = weddingDetails
    expect(() => toInstant(d.weddingDate, d.weddingTime, d.utcOffset)).not.toThrow()
    expect(() => toInstant(d.receptionDate, d.receptionTime, d.utcOffset)).not.toThrow()
    expect(() => toInstant(d.weddingDate, d.ceremonyEndTime, d.utcOffset)).not.toThrow()
    expect(() => toInstant(d.receptionDate, d.receptionEndTime, d.utcOffset)).not.toThrow()
  })
})

describe('security headers', () => {
  it('match across vercel.json, public/_headers and the preview server', () => {
    const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'))
    const all = Object.fromEntries(vercel.headers[0].headers.map((h) => [h.key, h.value]))
    expect(all).toEqual(securityHeaders)
    const netlify = readFileSync('public/_headers', 'utf8')
    for (const [k, v] of Object.entries(securityHeaders)) expect(netlify).toContain(`${k}: ${v}`)
  })
})
