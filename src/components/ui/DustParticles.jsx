import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/motion.js'

/**
 * Soft floating dust motes drawn on a canvas. Cheap enough for mid-range phones:
 * a few dozen dots, DPR capped at 2, paused when the tab is hidden.
 */
export default function DustParticles({ count = 34, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx || prefersReducedMotion()) return undefined

    let width = 0
    let height = 0
    let frame = 0
    let running = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -0.05 - Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
      speed: 0.004 + Math.random() * 0.01,
    }))

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)
      for (const m of motes) {
        m.x += m.vx
        m.y += m.vy
        m.phase += m.speed
        if (m.y < -10) {
          m.y = height + 10
          m.x = Math.random() * width
        }
        if (m.x < -10) m.x = width + 10
        if (m.x > width + 10) m.x = -10
        const alpha = 0.18 + 0.45 * (0.5 + 0.5 * Math.sin(m.phase))
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3)
        g.addColorStop(0, `rgba(236, 214, 170, ${alpha})`)
        g.addColorStop(1, 'rgba(236, 214, 170, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r * 3, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    const onVisibility = () => {
      running = !document.hidden
      cancelAnimationFrame(frame)
      if (running) frame = requestAnimationFrame(draw)
    }
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      running = false
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [count])

  return <canvas ref={canvasRef} className={`dust ${className}`} aria-hidden="true" />
}
