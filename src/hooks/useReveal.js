import { useLayoutEffect } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion.js'

/**
 * Gently reveals every [data-reveal] element inside `scopeRef` as it scrolls into view.
 *   data-reveal="up"    fade + rise (default)
 *   data-reveal="fade"  fade only
 *   data-reveal="clip"  photograph unveiled from the bottom (with a slow settle)
 * Any [data-parallax] image drifts slightly while its section scrolls past.
 */
export default function useReveal(scopeRef) {
  useLayoutEffect(() => {
    const scope = scopeRef.current
    if (!scope || prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]', scope).forEach((el) => {
        const kind = el.dataset.reveal || 'up'
        const delay = Number(el.dataset.delay || 0)
        const trigger = { trigger: el, start: 'top 88%', once: true }

        if (kind === 'clip') {
          gsap.set(el, { opacity: 1 })
          gsap.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, delay, ease: 'expo.inOut', scrollTrigger: trigger },
          )
          const img = el.querySelector('img')
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.25 },
              { scale: 1, duration: 2.4, delay, ease: 'power3.out', scrollTrigger: trigger },
            )
          }
          return
        }

        gsap.fromTo(
          el,
          { opacity: 0, y: kind === 'fade' ? 0 : 34 },
          { opacity: 1, y: 0, duration: 1.3, delay, ease: 'power3.out', scrollTrigger: trigger },
        )
      })

      gsap.utils.toArray('[data-parallax]', scope).forEach((el) => {
        const amount = Number(el.dataset.parallax || 8)
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    }, scope)

    return () => ctx.revert()
  }, [scopeRef])
}
