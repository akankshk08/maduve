/** Builders for outbound links. Every user-controlled value is URL-encoded. */

export function mapsUrl(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

/** Digits only, as wa.me requires (country code, no "+", spaces or leading 00). */
export function normalizePhone(phone) {
  return String(phone).replace(/\D/g, '').replace(/^00/, '')
}

export function whatsappMessageUrl(phone, text) {
  const number = normalizePhone(phone)
  const base = number ? `https://wa.me/${number}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}

/**
 * Opens a link in a new tab without giving it access to this page.
 * (window.open with "noopener" always returns null, so a real link click is used instead.)
 */
export function openExternal(url) {
  const a = document.createElement('a')
  a.href = url
  a.target = '_blank'
  a.rel = 'noopener noreferrer'
  document.body.appendChild(a)
  a.click()
  a.remove()
}
