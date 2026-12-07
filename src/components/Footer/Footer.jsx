import { weddingDetails } from '../../config/wedding.js'
import { formatDotDate } from '../../lib/dates.js'
import './footer.css'

export default function Footer() {
  const { brideName, groomName, weddingDate, hashtag } = weddingDetails
  return (
    <footer className="footer">
      <p className="footer__monogram script" aria-hidden="true">
        {brideName.charAt(0)}
        <span>&amp;</span>
        {groomName.charAt(0)}
      </p>
      <p className="footer__date">{formatDotDate(weddingDate)}</p>
      {hashtag && <p className="footer__tag">{hashtag}</p>}
      <p className="footer__privacy">
        This invitation uses no cookies or tracking. RSVP replies are sent directly to the couple through WhatsApp.
      </p>
    </footer>
  )
}
