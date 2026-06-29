/**
 * SmoothScroll — PROVIDER (UI infrastructure, no domain data).
 *
 * Wraps the app with Lenis to give the whole page buttery-smooth, momentum-based
 * scrolling. This is presentation infrastructure, so it lives in `ui/providers/`
 * (not in an atomic level). It holds no festival data.
 */

import { ReactLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'

export interface SmoothScrollProps {
  children: React.ReactNode
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const reduceMotion = useReducedMotion()

  // Respect the user's OS setting: no smoothing when reduced motion is requested.
  if (reduceMotion) {
    return <>{children}</>
  }

  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  )
}
