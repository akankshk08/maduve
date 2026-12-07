import { useMemo, useRef } from 'react'
import { weddingDetails } from '../../config/wedding.js'
import { formatLongDate, toInstant } from '../../lib/dates.js'
import useCountdown from '../../hooks/useCountdown.js'
import useReveal from '../../hooks/useReveal.js'
import './countdown.css'

const UNITS = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['minutes', 'Minutes'],
  ['seconds', 'Seconds'],
]

/** Scene 7 — live countdown to the ceremony (venue time, correct in every time zone). */
export default function WeddingCountdown() {
  const ref = useRef(null)
  useReveal(ref)
  const { weddingDate, weddingTime, utcOffset } = weddingDetails
  const target = useMemo(() => toInstant(weddingDate, weddingTime, utcOffset), [weddingDate, weddingTime, utcOffset])
  const left = useCountdown(target)

  return (
    <section ref={ref} className="section countdown" aria-labelledby="countdown-title">
      <header className="section__head">
        <p className="kicker" data-reveal="fade">
          {formatLongDate(weddingDate)}
        </p>
        <h2 id="countdown-title" className="display" data-reveal>
          {left.done ? (
            <>
              Today, <em>forever begins.</em>
            </>
          ) : (
            <>
              Counting down to <em>forever</em>
            </>
          )}
        </h2>
      </header>

      {!left.done && (
        <div className="countdown__grid" data-reveal data-delay="0.15">
          <p className="visually-hidden">
            {left.days} days, {left.hours} hours and {left.minutes} minutes to go.
          </p>
          {UNITS.map(([key, label]) => (
            <div key={key} className="countdown__unit" aria-hidden="true">
              <span className="countdown__value">{String(left[key]).padStart(2, '0')}</span>
              <span className="countdown__label">{label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
