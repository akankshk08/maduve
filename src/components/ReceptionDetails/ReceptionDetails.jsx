import { useRef } from 'react'
import { weddingDetails } from '../../config/wedding.js'
import useReveal from '../../hooks/useReveal.js'
import EventDetails from '../ui/EventDetails.jsx'
import Photo from '../ui/Photo.jsx'
import './reception.css'

/** Scene 6 — the candlelit celebration. */
export default function ReceptionDetails() {
  const ref = useRef(null)
  useReveal(ref)
  const d = weddingDetails

  return (
    <section ref={ref} className="reception" aria-labelledby="reception-title">
      <figure className="reception__media" data-reveal="clip">
        <div className="reception__parallax" data-parallax="7">
          <Photo
            name="reception-evening"
            alt="A long candlelit dinner table with white roses beneath trees strung with warm lights"
            focus="50% 55%"
            sizes="(min-width: 900px) 50vw, 100vw"
          />
        </div>
      </figure>

      <div className="reception__text">
        <p className="kicker reception__kicker" data-reveal="fade">
          After the vows
        </p>
        <h2 id="reception-title" className="reception__title" data-reveal>
          Let&rsquo;s Celebrate <em>Love</em>
        </h2>
        <p className="reception__copy" data-reveal data-delay="0.1">
          Join us for an unforgettable evening of love, laughter and celebration.
        </p>
        <EventDetails
          tone="light"
          date={d.receptionDate}
          time={d.receptionTime}
          venue={d.receptionVenue}
          address={d.receptionAddress !== d.ceremonyAddress ? d.receptionAddress : ''}
        />
      </div>
    </section>
  )
}
