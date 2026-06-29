/**
 * Constellation — ATOM.
 *
 * Static render of the 12 zodiac constellations from the shared hard-point data
 * (`./zodiac`). Each node oscillates a little and ALWAYS returns to its hard
 * point (node-amp kept ≤2px per simulation, so the shape never deforms).
 * Connections are predefined (not proximity-based).
 *
 * Domain agnostic, pointer-inert. Respects prefers-reduced-motion (static frame).
 */

import { useEffect, useRef } from 'react'
import { PLACEMENTS, ZODIAC, scaleFactor } from './zodiac'

export interface ConstellationProps {
  className?: string
  /** Node/line color (canvas needs a literal color). */
  color?: string
}

export function Constellation({ className, color = '#d4a24a' }: ConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const NODE_AMP = 2 // ≤2px keeps edge deviation <12% (simulation)
    const SWAY_AMP = 5
    const ROT_AMP = 0.04

    let width = 0
    let height = 0
    let raf = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now: number) => {
      const t = reduce ? 0 : now / 1000
      const sf = scaleFactor(width)
      ctx.clearRect(0, 0, width, height)

      for (let p = 0; p < PLACEMENTS.length; p++) {
        const place = PLACEMENTS[p]
        const cst = ZODIAC[place.key]
        const s = place.scale * sf
        const ph = p * 1.7
        const ox = width * place.cx + Math.sin(t * 0.25 + ph) * SWAY_AMP
        const oy = height * place.cy + Math.cos(t * 0.2 + ph) * SWAY_AMP
        const rot = Math.sin(t * 0.15 + ph) * ROT_AMP
        const cos = Math.cos(rot)
        const sin = Math.sin(rot)

        const nodes = cst.stars.map((star, i) => {
          const bx = (star.x - 0.5) * s
          const by = (star.y - 0.5) * s
          const nph = ph + i * 1.3
          return {
            x: ox + bx * cos - by * sin + Math.sin(t * 0.9 + nph) * NODE_AMP,
            y: oy + bx * sin + by * cos + Math.cos(t * 1.1 + nph) * NODE_AMP,
          }
        })

        ctx.strokeStyle = color
        ctx.lineWidth = 1
        ctx.globalAlpha = 0.24
        for (const [a, b] of cst.edges) {
          ctx.beginPath()
          ctx.moveTo(nodes[a].x, nodes[a].y)
          ctx.lineTo(nodes[b].x, nodes[b].y)
          ctx.stroke()
        }

        ctx.fillStyle = color
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i]
          const twinkle = reduce ? 1 : 0.8 + 0.2 * Math.sin(t * 1.6 + i)
          ctx.globalAlpha = 0.8 * twinkle
          ctx.beginPath()
          ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha = 0.14 * twinkle
          ctx.beginPath()
          ctx.arc(n.x, n.y, 4.5, 0, Math.PI * 2)
          ctx.fill()
        }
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
  }, [color])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
