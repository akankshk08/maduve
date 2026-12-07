import { useLayoutEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { weddingDetails } from '../../config/wedding.js'
import { formatLongDate } from '../../lib/dates.js'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import Sprig from '../ui/Sprig.jsx'
import './invitation.css'

/** Scene 2 — the invitation card, styled after the ivory, gold-edged stationery. */
export default function InvitationReveal({ play }) {
  const ref = useRef(null)
  const { brideName, groomName, weddingDate } = weddingDetails

  useLayoutEffect(() => {
    if (!play || prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.invite__card', { opacity: 0, scale: 0.94, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 1.6 })
        .fromTo('.invite__frame', { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0.3)
        .fromTo('.sprig', { opacity: 0 }, { opacity: 1, duration: 1.8, stagger: 0.2 }, 0.5)
        .fromTo(
          '.invite__kicker',
          { opacity: 0, letterSpacing: '0.7em' },
          { opacity: 1, letterSpacing: '0.34em', duration: 1.8 },
          0.6,
        )
        .fromTo(
          '.invite__name',
          { opacity: 0, clipPath: 'inset(-20% 100% -20% 0%)' },
          { opacity: 1, clipPath: 'inset(-20% -10% -20% 0%)', duration: 1.8, stagger: 0.75, ease: 'power2.inOut' },
          1.1,
        )
        .fromTo('.invite__amp', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.2 }, 1.9)
        .fromTo('.invite__line', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.2 }, 3.1)
        .fromTo('.invite__cue', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 4)
    }, ref)
    return () => ctx.revert()
  }, [play])

  return (
    <section ref={ref} className="invite" aria-labelledby="invite-names">
      <div className="invite__card">
        <div className="invite__frame" aria-hidden="true" />
        <Sprig className="sprig--tl" />
        <Sprig className="sprig--br" />

        <p className="invite__kicker">Together with their families</p>

        <h1 id="invite-names" className="invite__names">
          <span className="invite__name script">{brideName}</span>
          <span className="invite__amp">&amp;</span>
          <span className="invite__name script">{groomName}</span>
        </h1>

        <p className="invite__line invite__lead">Joyfully invite you to celebrate their wedding</p>
        <div className="invite__line flourish" aria-hidden="true">
          <span />
        </div>
        <p className="invite__line invite__date">{formatLongDate(weddingDate)}</p>
      </div>

      <a className="invite__cue" href="#hero" aria-label="Continue to the invitation">
        <span>Scroll</span>
        <ChevronDown aria-hidden="true" />
      </a>
    </section>
  )
}
