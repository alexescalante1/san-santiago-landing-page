/**
 * Reveal — ATOM.
 *
 * A "dumb" wrapper that animates its children into view as they enter the
 * viewport (fade + slide-up). Knows nothing about the festival domain. Use the
 * `delay` prop to stagger sibling reveals. Respects prefers-reduced-motion.
 */

import { motion, useReducedMotion } from 'motion/react'

export interface RevealProps {
  children: React.ReactNode
  /** Stagger delay in seconds. */
  delay?: number
  /** Vertical travel distance in px (slide-up amount). */
  y?: number
  className?: string
}

export function Reveal({ children, delay = 0, y = 24, className }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
