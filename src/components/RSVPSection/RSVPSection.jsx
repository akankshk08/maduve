import { useRef, useState } from 'react'
import { Heart, MapPin, Share2 } from 'lucide-react'
import { weddingDetails } from '../../config/wedding.js'
import { formatLongDate } from '../../lib/dates.js'
import { mapsUrl, openExternal, whatsappMessageUrl } from '../../lib/links.js'
import useReveal from '../../hooks/useReveal.js'
import Photo from '../ui/Photo.jsx'
import CalendarButton from './CalendarButton.jsx'
import RSVPDialog from './RSVPDialog.jsx'
import './rsvp.css'

/** Scene 8 — the closing note and every action a guest needs. */
export default function RSVPSection() {
  const ref = useRef(null)
  const [rsvpOpen, setRsvpOpen] = useState(false)
  useReveal(ref)
  const { brideName, groomName, weddingDate, ceremonyAddress } = weddingDetails

  const share = () => {
    const url = window.location.origin + window.location.pathname
    const text = `You're invited to the wedding of ${brideName} & ${groomName} — ${formatLongDate(weddingDate)}.\n${url}`
    openExternal(whatsappMessageUrl('', text))
  }

  return (
    <section ref={ref} id="rsvp" className="section rsvp" aria-labelledby="rsvp-title">
      <div className="rsvp__grid">
        <figure className="rsvp__photo" data-reveal="clip">
          <div className="rsvp__parallax" data-parallax="5">
            <Photo
              name="wedding-stationery"
              alt="An ivory wedding invitation with gold edging and olive sprigs, in an envelope sealed with gold wax"
              focus="50% 50%"
              sizes="(min-width: 900px) 38vw, 80vw"
            />
          </div>
        </figure>

        <div className="rsvp__text">
          <Heart className="rsvp__heart" aria-hidden="true" data-reveal="fade" />
          <h2 id="rsvp-title" className="rsvp__title" data-reveal>
            &ldquo;Your presence would mean <em>the world</em> to us.&rdquo;
          </h2>
          <p className="body-copy" data-reveal data-delay="0.1">
            We cannot wait to celebrate this special day with you.
          </p>
          <p className="rsvp__signoff" data-reveal data-delay="0.2">
            <span>With love,</span>
            <span className="script rsvp__names">
              {brideName} &amp; {groomName}
            </span>
          </p>

          <div className="rsvp__actions" data-reveal data-delay="0.3">
            <button type="button" className="btn btn--solid rsvp__primary" onClick={() => setRsvpOpen(true)}>
              RSVP
            </button>
            <a className="btn" href={mapsUrl(ceremonyAddress)} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" />
              Location
            </a>
            <CalendarButton />
            <button type="button" className="btn rsvp__share" onClick={share}>
              <Share2 aria-hidden="true" />
              Share on WhatsApp
            </button>
          </div>
        </div>
      </div>

      <RSVPDialog open={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </section>
  )
}
