import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import { asset } from '../../lib/assets.js'
import { weddingDetails } from '../../config/wedding.js'
import { formatDotDate } from '../../lib/dates.js'
import DustParticles from '../ui/DustParticles.jsx'
import { FLAP_BACK_CLIP, FLAP_CLIP, HINGE, IMAGE, POCKET_CLIP, VIEW } from './geometry.js'
import './envelope.css'
import './envelope-card.css'

const SRC = asset('assets/wedding-envelope.webp')

/**
 * Scene 1 — the sealed envelope. Tapping breaks the seal, lifts the flap,
 * draws the card out and pushes the camera into it before handing over.
 */
export default function EnvelopeOpening({ onOpened }) {
  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [opening, setOpening] = useState(false)
  const { brideName, groomName, weddingDate } = weddingDetails

  // Scale the 1024px-wide photo coordinate space to the stage size.
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    const apply = () => stage.style.setProperty('--s', String(stage.clientWidth / IMAGE.width))
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(stage)
    return () => ro.disconnect()
  }, [])

  // Reveal the stage once the photo has loaded (decoded) so nothing pops in half-drawn.
  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.src = SRC
    const done = () => !cancelled && setReady(true)
    img.decode ? img.decode().then(done, done) : (img.onload = img.onerror = done)
    const fallback = setTimeout(done, 4000)
    return () => {
      cancelled = true
      clearTimeout(fallback)
    }
  }, [])

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.env-stage',
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 1.8, ease: 'power3.out' },
      )
      gsap.fromTo('.env-hint', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1.2, delay: 1, ease: 'power2.out' })
    }, rootRef)
    return () => ctx.revert()
  }, [ready])

  const open = useCallback(() => {
    if (opening) return
    setOpening(true)
    const root = rootRef.current

    if (prefersReducedMotion()) {
      gsap.to(root, { opacity: 0, duration: 0.5, onComplete: onOpened })
      return
    }

    const q = gsap.utils.selector(root)
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })

    tl.to(q('.env-hint'), { opacity: 0, y: 8, duration: 0.4 })
      // a warm glint across the seal, then it cracks
      .fromTo(q('.env-glint'), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.15, duration: 0.45 }, 0)
      .to(q('.env-glint'), { opacity: 0, duration: 0.6 }, 0.45)
      .to(q('.env-stage'), { x: 1.5, duration: 0.05, repeat: 3, yoyo: true, ease: 'none' }, 0.4)
      .set(q('.env-stage'), { x: 0 })
      // the flap lifts on its hinge…
      .to(q('.env-flap'), { rotationX: 90, duration: 0.75, ease: 'power2.in' }, 0.7)
      .set(q('.env-flap-front'), { opacity: 0 })
      .set(q('.env-flap-back'), { opacity: 1 })
      .set(q('.env-flap-wrap'), { zIndex: 1 })
      .to(q('.env-flap'), { rotationX: 178, duration: 0.85, ease: 'power2.out' })
      // …and the card slides out
      .to(q('.env-card'), { y: -370, duration: 1.6, ease: 'power3.inOut' }, '-=0.45')
      .add(() => {
        // Push the camera into the card: keep the card centre fixed while scaling,
        // then glide it to the middle of the screen.
        const card = q('.env-card')[0].getBoundingClientRect()
        const stage = stageRef.current.getBoundingClientRect()
        const ox = card.left + card.width / 2 - stage.left
        const oy = card.top + card.height / 2 - stage.top
        const dx = window.innerWidth / 2 - (card.left + card.width / 2)
        const dy = window.innerHeight / 2 - (card.top + card.height / 2)
        const scale = Math.min((window.innerWidth * 0.9) / card.width, 3.2)
        gsap
          .timeline({ onComplete: onOpened })
          .set(stageRef.current, { transformOrigin: `${ox}px ${oy}px` })
          .to(stageRef.current, { x: dx, y: dy, scale, duration: 1.5, ease: 'power3.inOut' })
          .to(
            q('.env-photo, .env-pocket, .env-flap-wrap, .env-interior'),
            { opacity: 0, duration: 0.9, ease: 'power1.out' },
            0.1,
          )
          .to(q('.env-glow, .dust'), { opacity: 0, duration: 0.9 }, 0)
          .to(q('.env-card'), { opacity: 0, duration: 0.6, ease: 'power1.in' }, 1.05)
      })
  }, [opening, onOpened])

  return (
    <div ref={rootRef} className={`envelope${ready ? ' is-ready' : ''}`}>
      <div className="env-glow" aria-hidden="true" />
      <DustParticles count={30} />

      <button
        type="button"
        className="env-trigger"
        onClick={open}
        disabled={opening}
        aria-label={`Open the wedding invitation from ${brideName} and ${groomName}`}
      >
        <span ref={stageRef} className="env-stage">
          <span ref={canvasRef} className="env-canvas" style={{ top: `calc(${-VIEW.top}px * var(--s, 0.4))` }}>
            <img className="env-photo" src={SRC} alt="" width={IMAGE.width} height={IMAGE.height} />
            <span className="env-interior" style={{ clipPath: FLAP_CLIP }} />

            <span className="env-card-frame" style={hingeFrame}>
              <span className="env-card">
                <span className="env-card__inner">
                  <span className="env-card__kicker">Together with their families</span>
                  <span className="env-card__names">
                    {brideName} <i>&amp;</i> {groomName}
                  </span>
                  <span className="env-card__date">{formatDotDate(weddingDate)}</span>
                </span>
              </span>
            </span>

            <img
              className="env-pocket"
              src={SRC}
              alt=""
              width={IMAGE.width}
              height={IMAGE.height}
              style={{ clipPath: POCKET_CLIP }}
            />

            <span className="env-flap-wrap" style={hingeFrame}>
              <span className="env-flap">
                <img
                  className="env-flap-front"
                  src={SRC}
                  alt=""
                  width={IMAGE.width}
                  height={IMAGE.height}
                  style={{ ...counterRotate, clipPath: FLAP_CLIP }}
                />
                <span className="env-flap-back" style={{ ...counterRotate, clipPath: FLAP_BACK_CLIP }} />
              </span>
            </span>

            <span className="env-glint" aria-hidden="true" />
          </span>
        </span>
      </button>

      <p className="env-hint" aria-hidden="true">
        <span className="env-hint__line" />
        Tap to Open Invitation
      </p>
    </div>
  )
}

/** A frame aligned with the envelope's (slightly tilted) top edge. */
const hingeFrame = {
  left: `${HINGE.x}px`,
  top: `${HINGE.y}px`,
  transform: `rotate(${HINGE.angle}deg)`,
}

/** Undo the hinge tilt so slices of the photo line up with the original. */
const counterRotate = {
  left: `${-HINGE.x}px`,
  top: `${-HINGE.y}px`,
  transformOrigin: `${HINGE.x}px ${HINGE.y}px`,
  transform: `rotate(${-HINGE.angle}deg)`,
}
