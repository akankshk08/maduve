import { useRef } from 'react'
import { weddingDetails } from '../../config/wedding.js'
import useReveal from '../../hooks/useReveal.js'
import EventDetails from '../ui/EventDetails.jsx'
import Photo from '../ui/Photo.jsx'
import './ceremony.css'

/** Scene 5 — the ceremony, framed by the floral arch. */
export default function CeremonyDetails() {
  const ref = useRef(null)
  useReveal(ref)
  const d = weddingDetails

  return (
    <section ref={ref} className="section ceremony" aria-labelledby="ceremony-title">
      <div className="ceremony__grid">
        <figure className="ceremony__arch" data-reveal="clip">
          <div className="ceremony__parallax" data-parallax="5">
            <Photo
              name="ceremony-aisle"
              alt="A garden aisle lined with white roses and candles, leading to a floral wedding arch"
              focus="50% 45%"
              sizes="(min-width: 900px) 40vw, 86vw"
            />
          </div>
        </figure>

        <div className="ceremony__text">
          <p className="kicker" data-reveal="fade">
            Please join us for
          </p>
          <h2 id="ceremony-title" className="ceremony__title" data-reveal>
            The Wedding Ceremony
          </h2>
          <div className="flourish" aria-hidden="true" data-reveal="fade">
            <span />
          </div>
          <EventDetails date={d.weddingDate} time={d.weddingTime} venue={d.ceremonyVenue} address={d.ceremonyAddress} />
        </div>
      </div>
    </section>
  )
}
