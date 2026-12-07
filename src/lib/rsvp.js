/** RSVP form validation + WhatsApp message composition (pure functions, unit-tested). */

export const RSVP_LIMITS = { name: 80, message: 300 }

export function validateRsvp(values, maxGuests) {
  const errors = {}
  const name = String(values.name ?? '').trim()
  if (!name) errors.name = 'Please tell us your name.'
  else if (name.length > RSVP_LIMITS.name) errors.name = `Please keep your name under ${RSVP_LIMITS.name} characters.`

  if (values.attending !== 'yes' && values.attending !== 'no') {
    errors.attending = 'Please let us know if you can join us.'
  }

  if (values.attending === 'yes') {
    const guests = Number(values.guests)
    if (!Number.isInteger(guests) || guests < 1 || guests > maxGuests) {
      errors.guests = `Please choose between 1 and ${maxGuests} guests.`
    }
  }

  const message = String(values.message ?? '').trim()
  if (message.length > RSVP_LIMITS.message) {
    errors.message = `Please keep your note under ${RSVP_LIMITS.message} characters.`
  }
  return errors
}

export function composeRsvpMessage(values, couple) {
  const name = String(values.name).trim()
  const note = String(values.message ?? '').trim()
  const lines =
    values.attending === 'yes'
      ? [
          `Dear ${couple}, this is ${name}.`,
          `Joyfully accepting your wedding invitation — ${values.guests} ${Number(values.guests) === 1 ? 'guest' : 'guests'}.`,
        ]
      : [
          `Dear ${couple}, this is ${name}.`,
          'Sadly I will not be able to attend, but I send all my love for your wedding day.',
        ]
  if (note) lines.push('', note)
  return lines.join('\n')
}
