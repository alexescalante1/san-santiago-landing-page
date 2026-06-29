/**
 * Particles — ATOM.
 *
 * Classic free-floating particle field: small golden dots drifting slowly with
 * NO connections (independent from the Constellation atom — they don't affect or
 * touch the constellations). Domain agnostic, pointer-inert, fills its container
 * (use `absolute inset-0`).
 *
 * Respects prefers-reduced-motion: draws a single static frame (no drift).
 */

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  /** Base alpha + twinkle phase. */
  a: number
  ph: number
}

export interface ParticlesProps {
  className?: string
  /** Upper bound for particle count (scales down with smaller areas). */
  density?: number
  /** Particle color (canvas needs a literal color). */
  color?: string
}

export function Particles({
  className,
  density = 90,
  color = '#d4a24a',
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let width = 0
    let height = 0
    let raf = 0
    let last = 0
    let particles: Particle[] = []

    const build = () => {
      const count = Math.min(density, Math.max(24, Math.round((width * height) / 10000)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 14, // px/s
        vy: (Math.random() - 0.5) * 14,
        r: 0.6 + Math.random() * 1.4,
        a: 0.25 + Math.random() * 0.4,
        ph: Math.random() * Math.PI * 2,
      }))
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
    }

    const draw = (now: number) => {
      if (!last) last = now
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = now / 1000

      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = color

      for (const p of particles) {
        if (!reduce) {
          p.x += p.vx * dt
          p.y += p.vy * dt
          // wrap around the edges
          if (p.x < 0) p.x += width
          else if (p.x > width) p.x -= width
          if (p.y < 0) p.y += height
          else if (p.y > height) p.y -= height
        }
        const twinkle = reduce ? 1 : 0.7 + 0.3 * Math.sin(t * 1.5 + p.ph)
        ctx.globalAlpha = p.a * twinkle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    resize()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [density, color])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
