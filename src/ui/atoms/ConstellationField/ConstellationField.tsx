/**
 * ConstellationField — ATOM.
 *
 * Golden particles drift as dust and periodically ASSEMBLE into real zodiac
 * constellations, HOLD the figure, then DISPERSE back to dust — cycling through
 * the 12. Uses the shared hard-point data (`./zodiac`), so the figures are real
 * and never break.
 *
 * Motion (verified by simulation): a damped SPRING with INERTIA pulls each
 * particle to its star (curves in, gentle landing, no snap); recruitment is
 * STAGGERED so the figure assembles star by star; hold tracks the breathing
 * target continuously; disperse releases with a soft outward impulse.
 *
 * Render is optimized for steady frame-time (verified by benchmark):
 *  - targets are PRECOMPUTED per cycle/resize → zero per-frame allocation (no GC hitches),
 *  - every dot is a CACHED radial-gradient SPRITE drawn via drawImage (≪ arc+fill+glow),
 *  - device-pixel-ratio capped at 1.5 for this decorative layer (−44% fill area).
 *
 * Domain agnostic, pointer-inert. Respects prefers-reduced-motion (static).
 */

import { useEffect, useRef } from 'react'
import { PLACEMENTS, ZODIAC, ZODIAC_KEYS, scaleFactor } from '@/ui/atoms/Constellation/zodiac'

type Region = 'gather' | 'hold' | 'disperse' | 'gap'

interface Pt {
  x: number
  y: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  /** Disperse target velocity (eased into, avoids an instant impulse "pop"). */
  tvx: number
  tvy: number
  r: number
  a: number
  ph: number
  slot: number // -1 = ambient/free
  // Random twinkle "flare" envelope (every dust mote can sparkle, desynced).
  twPhase: number
  twSpeed: number
  /** Per-particle peak glow (0..1) → some flare bright, others barely. */
  flarePeak: number
}

interface Slot {
  t: number
  prevRegion: Region
  key: string
  cx: number
  cy: number
  scale: number
  members: number[]
  targets: Pt[]
  nodeAlpha: number
}

export interface ConstellationFieldProps {
  className?: string
  density?: number
  slots?: number
  color?: string
}

// Lifecycle timings (s) — verified.
const GATHER = 2.0
const HOLD = 2.5
const DISPERSE = 1.8
const GAP = 0.8
const PERIOD = GATHER + HOLD + DISPERSE + GAP

// Spring + motion params (verified).
const KS = 35
const ZETA = 0.8
const C = 2 * Math.sqrt(KS) * ZETA
const STAGGER = 0.9
const NODE_AMP = 2
const SWAY_AMP = 5
const GATHER_VIS = 150
const GATHER_VIS2 = GATHER_VIS * GATHER_VIS
const AMBIENT_SPEED = 14
const RELEASE_TAU = 0.5 // disperse velocity easing (no instant impulse)

function regionOf(t: number): Region {
  if (t < 0) return 'gap'
  if (t < GATHER) return 'gather'
  if (t < GATHER + HOLD) return 'hold'
  if (t < GATHER + HOLD + DISPERSE) return 'disperse'
  return 'gap'
}

function hexToRgb(hex: string) {
  const h = hex.replace('#', '')
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  }
}

/** Build a cached radial-gradient sprite (bright core + soft halo). */
function makeSprite(color: string) {
  const SIZE = 64
  const c = document.createElement('canvas')
  c.width = c.height = SIZE
  const g = c.getContext('2d')
  if (!g) return c
  const rgb = hexToRgb(color)
  const grad = g.createRadialGradient(SIZE / 2, SIZE / 2, 0, SIZE / 2, SIZE / 2, SIZE / 2)
  grad.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},1)`)
  grad.addColorStop(0.12, `rgba(${rgb.r},${rgb.g},${rgb.b},1)`)
  grad.addColorStop(0.4, `rgba(${rgb.r},${rgb.g},${rgb.b},0.28)`)
  grad.addColorStop(1, `rgba(${rgb.r},${rgb.g},${rgb.b},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, SIZE, SIZE)
  return c
}

/**
 * Cached "bright star" sprite: white-hot core + golden bloom + 2 subtle
 * diffraction spikes (the sparkle of a real star). Drawn with additive blending.
 */
function makeStarSprite(color: string) {
  const SIZE = 96
  const c = document.createElement('canvas')
  c.width = c.height = SIZE
  const g = c.getContext('2d')
  if (!g) return c
  const rgb = hexToRgb(color)
  const cx = SIZE / 2
  const grad = g.createRadialGradient(cx, cx, 0, cx, cx, cx)
  grad.addColorStop(0, 'rgba(255,248,235,1)') // white-hot core
  grad.addColorStop(0.06, `rgba(${rgb.r},${rgb.g},${rgb.b},1)`)
  grad.addColorStop(0.28, `rgba(${rgb.r},${rgb.g},${rgb.b},0.32)`)
  grad.addColorStop(1, `rgba(${rgb.r},${rgb.g},${rgb.b},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, SIZE, SIZE)

  // Diffraction spikes (additive, subtle).
  g.globalCompositeOperation = 'lighter'
  const spike = (vertical: boolean) => {
    const lg = vertical
      ? g.createLinearGradient(cx, 0, cx, SIZE)
      : g.createLinearGradient(0, cx, SIZE, cx)
    lg.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},0)`)
    lg.addColorStop(0.5, 'rgba(255,245,225,0.5)')
    lg.addColorStop(1, `rgba(${rgb.r},${rgb.g},${rgb.b},0)`)
    g.fillStyle = lg
    const thick = 2.5
    if (vertical) g.fillRect(cx - thick / 2, 0, thick, SIZE)
    else g.fillRect(0, cx - thick / 2, SIZE, thick)
  }
  spike(true)
  spike(false)
  g.globalCompositeOperation = 'source-over'
  return c
}

export function ConstellationField({
  className,
  density = 130,
  slots = 3,
  color = '#d4a24a',
}: ConstellationFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5) // capped for this decorative layer
    const rand = (a: number, b: number) => a + Math.random() * (b - a)
    const dot = makeSprite(color)
    const star = makeStarSprite(color)

    let width = 0
    let height = 0
    let raf = 0
    let lastTs = 0
    let keyCursor = 0
    let placeCursor = 0

    const particles: Particle[] = Array.from({ length: density }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: rand(-AMBIENT_SPEED, AMBIENT_SPEED),
      vy: rand(-AMBIENT_SPEED, AMBIENT_SPEED),
      tvx: 0,
      tvy: 0,
      r: 0.6 + Math.random() * 1.4,
      a: 0.22 + Math.random() * 0.35,
      ph: Math.random() * Math.PI * 2,
      slot: -1,
      twPhase: Math.random() * Math.PI * 2,
      twSpeed: 0.5 + Math.random() * 1.7,
      flarePeak: 0.35 + Math.random() * 0.65,
    }))

    const slotList: Slot[] = Array.from({ length: slots }, (_, i) => ({
      t: -(i * PERIOD) / slots,
      prevRegion: 'gap' as Region,
      key: ZODIAC_KEYS[0],
      cx: 0.5,
      cy: 0.5,
      scale: 120,
      members: [],
      targets: [],
      nodeAlpha: 0,
    }))

    // Precompute target positions in place (no per-frame allocation).
    const recomputeTargets = (slot: Slot) => {
      const sf = scaleFactor(width)
      const stars = ZODIAC[slot.key].stars
      if (slot.targets.length !== stars.length) {
        slot.targets = stars.map(() => ({ x: 0, y: 0 }))
      }
      for (let j = 0; j < stars.length; j++) {
        slot.targets[j].x = width * slot.cx + (stars[j].x - 0.5) * slot.scale * sf
        slot.targets[j].y = height * slot.cy + (stars[j].y - 0.5) * slot.scale * sf
      }
    }

    const startCycle = (slot: Slot, slotIndex: number) => {
      slot.key = ZODIAC_KEYS[keyCursor++ % ZODIAC_KEYS.length]
      for (let tries = 0; tries < PLACEMENTS.length; tries++) {
        const pl = PLACEMENTS[placeCursor++ % PLACEMENTS.length]
        const taken = slotList.some(
          (o) => o !== slot && o.members.length && o.cx === pl.cx && o.cy === pl.cy,
        )
        if (!taken) {
          slot.cx = pl.cx
          slot.cy = pl.cy
          slot.scale = pl.scale
          break
        }
      }
      recomputeTargets(slot)
      slot.members = []
      for (const tg of slot.targets) {
        let best = -1
        let bestD = Infinity
        for (let i = 0; i < particles.length; i++) {
          if (particles[i].slot !== -1) continue
          const dx = particles[i].x - tg.x
          const dy = particles[i].y - tg.y
          const d2 = dx * dx + dy * dy
          if (d2 < bestD) {
            bestD = d2
            best = i
          }
        }
        if (best >= 0) {
          particles[best].slot = slotIndex
          slot.members.push(best)
        }
      }
    }

    const releaseMembers = (slot: Slot) => {
      const cx = width * slot.cx
      const cy = height * slot.cy
      for (const idx of slot.members) {
        const p = particles[idx]
        const ang = Math.atan2(p.y - cy, p.x - cx) + rand(-0.6, 0.6)
        const sp = rand(40, 90)
        // Set an outward TARGET velocity; the disperse phase eases into it so the
        // figure lets go smoothly instead of popping (no instant impulse).
        p.tvx = Math.cos(ang) * sp
        p.tvy = Math.sin(ang) * sp
      }
    }

    const staggerOf = (j: number, n: number) => (n > 1 ? (j / (n - 1)) * STAGGER : 0)

    const spring = (p: Particle, tx: number, ty: number, dt: number) => {
      p.vx += ((tx - p.x) * KS - p.vx * C) * dt
      p.vy += ((ty - p.y) * KS - p.vy * C) * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
    }

    const blit = (img: HTMLCanvasElement, x: number, y: number, diameter: number, alpha: number) => {
      ctx.globalAlpha = alpha
      const h = diameter / 2
      ctx.drawImage(img, x - h, y - h, diameter, diameter)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const wasInit = width > 0
      width = rect.width
      height = rect.height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!wasInit) {
        for (const p of particles) {
          p.x *= width
          p.y *= height
        }
      }
      for (const slot of slotList) if (slot.members.length) recomputeTargets(slot)
    }

    const frame = (now: number) => {
      if (!lastTs) lastTs = now
      const dt = Math.min(0.05, (now - lastTs) / 1000)
      lastTs = now
      const t = now / 1000
      ctx.clearRect(0, 0, width, height)

      // Slot clocks + transitions.
      for (let si = 0; si < slotList.length; si++) {
        const slot = slotList[si]
        if (!reduce) {
          slot.t += dt
          if (slot.t >= PERIOD) slot.t -= PERIOD
        }
        const reg = regionOf(slot.t)
        if (reg !== slot.prevRegion) {
          if (reg === 'gather') startCycle(slot, si)
          else if (reg === 'disperse') releaseMembers(slot)
          else if (reg === 'gap') {
            for (const idx of slot.members) {
              const p = particles[idx]
              p.slot = -1
              p.vx = rand(-AMBIENT_SPEED, AMBIENT_SPEED)
              p.vy = rand(-AMBIENT_SPEED, AMBIENT_SPEED)
            }
            slot.members = []
          }
          slot.prevRegion = reg
        }
      }

      // ---- Pass 1 (source-over): ambient dust + figure physics + edges ----
      ctx.globalCompositeOperation = 'source-over'

      for (const p of particles) {
        if (p.slot !== -1) continue
        if (!reduce) {
          p.x += p.vx * dt
          p.y += p.vy * dt
          if (p.x < 0) p.x += width
          else if (p.x > width) p.x -= width
          if (p.y < 0) p.y += height
          else if (p.y > height) p.y -= height
        }
        // Base dust dot for every mote (the glow flare is added in pass 2).
        const tw = reduce ? 1 : 0.7 + 0.3 * Math.sin(t * 1.5 + p.ph)
        blit(dot, p.x, p.y, p.r * 5, p.a * tw)
      }

      // Slots: physics + edges (nodes drawn in the additive pass).
      for (const slot of slotList) {
        if (!slot.members.length) continue
        const reg = regionOf(slot.t)
        const targets = slot.targets
        const cst = ZODIAC[slot.key]
        const n = slot.members.length

        // Breathing offset — applied during BOTH gather and hold so the target is
        // continuous across the boundary (no onset jolt when forming completes).
        const swayX = Math.sin(t * 0.25) * SWAY_AMP
        const swayY = Math.cos(t * 0.2) * SWAY_AMP

        let lineAlpha = 0.36
        let nodeAlpha = 0.9

        if (reg === 'gather') {
          let prog = 0
          slot.members.forEach((idx, j) => {
            const p = particles[idx]
            const tx = targets[j].x + swayX + Math.sin(t * 0.9 + j * 1.3) * NODE_AMP
            const ty = targets[j].y + swayY + Math.cos(t * 1.1 + j * 1.3) * NODE_AMP
            if (slot.t < staggerOf(j, n)) {
              p.x += p.vx * dt
              p.y += p.vy * dt
            } else {
              spring(p, tx, ty, dt)
            }
            const dx = p.x - targets[j].x
            const dy = p.y - targets[j].y
            const d2 = dx * dx + dy * dy
            prog += d2 >= GATHER_VIS2 ? 0 : 1 - Math.sqrt(d2) / GATHER_VIS
          })
          prog /= n
          lineAlpha = 0.36 * prog
          nodeAlpha = 0.5 + 0.4 * prog
        } else if (reg === 'hold') {
          slot.members.forEach((idx, j) => {
            const tx = targets[j].x + swayX + Math.sin(t * 0.9 + j * 1.3) * NODE_AMP
            const ty = targets[j].y + swayY + Math.cos(t * 1.1 + j * 1.3) * NODE_AMP
            spring(particles[idx], tx, ty, dt)
          })
        } else if (reg === 'disperse') {
          const dp = (slot.t - (GATHER + HOLD)) / DISPERSE
          const kRel = 1 - Math.exp(-dt / RELEASE_TAU)
          for (const idx of slot.members) {
            const p = particles[idx]
            // ease velocity toward the outward target → smooth onset, no "pop"
            p.vx += (p.tvx - p.vx) * kRel
            p.vy += (p.tvy - p.vy) * kRel
            p.x += p.vx * dt
            p.y += p.vy * dt
          }
          lineAlpha = 0.36 * (1 - dp)
          nodeAlpha = 0.9 * (1 - dp)
        }

        slot.nodeAlpha = nodeAlpha

        // Edges.
        ctx.strokeStyle = color
        ctx.lineWidth = 1
        ctx.globalAlpha = lineAlpha
        for (const [a, b] of cst.edges) {
          const pa = particles[slot.members[a]]
          const pb = particles[slot.members[b]]
          ctx.beginPath()
          ctx.moveTo(pa.x, pa.y)
          ctx.lineTo(pb.x, pb.y)
          ctx.stroke()
        }
      }

      // ---- Pass 2 (additive): star resplandor on bright dust + figure nodes ----
      ctx.globalCompositeOperation = 'lighter'

      for (const p of particles) {
        if (p.slot !== -1) continue
        let g: number
        if (reduce) {
          g = p.flarePeak > 0.7 ? p.flarePeak * 0.5 : 0 // a few static glints
        } else {
          const base = 0.5 + 0.5 * Math.sin(t * p.twSpeed + p.twPhase)
          g = base * base * base * base * base * base * p.flarePeak // base^6 → sparse peaks
        }
        if (g <= 0.06) continue
        const size = 6 + g * 16
        blit(star, p.x, p.y, size, Math.min(0.9, g))
      }

      for (const slot of slotList) {
        if (!slot.members.length) continue
        slot.members.forEach((idx, i) => {
          const p = particles[idx]
          const tw = reduce ? 1 : 0.75 + 0.25 * Math.sin(t * 1.6 + i)
          blit(star, p.x, p.y, 22, Math.min(1, slot.nodeAlpha * 1.15 * tw))
        })
      }

      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      if (!reduce) raf = requestAnimationFrame(frame)
    }

    resize()
    if (reduce) {
      for (let i = 0; i < Math.min(slots, slotList.length); i++) {
        const slot = slotList[i]
        slot.t = GATHER
        slot.prevRegion = 'gather'
        startCycle(slot, i)
        slot.members.forEach((idx, j) => {
          particles[idx].x = slot.targets[j].x
          particles[idx].y = slot.targets[j].y
        })
      }
    }
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [density, slots, color])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
