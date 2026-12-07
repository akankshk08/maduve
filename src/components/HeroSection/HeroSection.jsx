import { useLayoutEffect, useRef } from 'react'
import { weddingDetails } from '../../config/wedding.js'
import { formatLongDate } from '../../lib/dates.js'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import Photo from '../ui/Photo.jsx'
import './hero.css'

/** Scene 3 — the couple at golden hour, full screen, with a slow cinematic push. */
export default function HeroSection() {
  const ref = useRef(null)
  const { brideName, groomName, weddingDate, ceremonyVenue } = weddingDetails

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      // Ken Burns: a slow push-in while the section is on screen
      gsap.fromTo(
        '.hero__media img',
        { scale: 1.18 },
        {
          scale: 1.02,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
      gsap.fromTo(
        '.hero__media',
        { yPercent: -6 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
        },
      )
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 55%', once: true } })
        .fromTo(
          '.hero__kicker',
          { opacity: 0, letterSpacing: '0.7em' },
          { opacity: 1, letterSpacing: '0.38em', duration: 1.8, ease: 'power3.out' },
        )
        .fromTo(
          '.hero__name',
          { opacity: 0, y: 30, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.6, stagger: 0.3, ease: 'power3.out' },
          0.3,
        )
        .fromTo(
          '.hero__meta > *',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1.2, stagger: 0.15, ease: 'power3.out' },
          1.1,
        )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="hero" className="hero" aria-label={`${brideName} and ${groomName}`}>
      <div className="hero__media">
        <Photo
          name="couple-villa"
          alt={`${brideName} and ${groomName} walking up the stone steps of a flower-covered villa at sunset`}
          sizes="100vw"
          focus="32% 50%"
        />
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__kicker">The wedding of</p>
        <h2 className="hero__names">
          <span className="hero__name script">{brideName}</span>
          <span className="hero__name hero__amp">&amp;</span>
          <span className="hero__name script">{groomName}</span>
        </h2>
        <div className="hero__meta">
          <span className="hero__rule" aria-hidden="true" />
          <p className="hero__date">{formatLongDate(weddingDate)}</p>
          <p className="hero__venue">{ceremonyVenue}</p>
        </div>
      </div>
    </section>
  )
}
