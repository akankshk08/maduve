import { MapPin } from 'lucide-react'
import { formatLongDate, formatTime } from '../../lib/dates.js'
import { mapsUrl } from '../../lib/links.js'

/** Date · time · venue · address, followed by a map button. Shared by ceremony and reception. */
export default function EventDetails({ date, time, venue, address, tone = 'dark' }) {
  return (
    <div className={`event event--${tone}`}>
      <dl className="event__list">
        <div data-reveal>
          <dt className="visually-hidden">Date</dt>
          <dd className="event__date">{formatLongDate(date)}</dd>
        </div>
        <div data-reveal data-delay="0.1">
          <dt className="visually-hidden">Time</dt>
          <dd className="event__time">{formatTime(time)}</dd>
        </div>
        <div className="event__rule" aria-hidden="true" data-reveal="fade" />
        <div data-reveal data-delay="0.15">
          <dt className="visually-hidden">Venue</dt>
          <dd className="event__venue">{venue}</dd>
        </div>
        {address && (
          <div data-reveal data-delay="0.2">
            <dt className="visually-hidden">Address</dt>
            <dd className="event__address">{address}</dd>
          </div>
        )}
      </dl>
      {address && (
        <a
          className={`btn${tone === 'light' ? ' btn--light' : ''}`}
          href={mapsUrl(address)}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          data-delay="0.25"
        >
          <MapPin aria-hidden="true" />
          View location
        </a>
      )}
    </div>
  )
}
