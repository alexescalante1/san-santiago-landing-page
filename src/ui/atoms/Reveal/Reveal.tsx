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
      // Dispara cuando el BORDE SUPERIOR entra (~100px en viewport), no cuando un
      // % del elemento es visible. `amount` (fracción) dependía de la altura: en
      // secciones altas (ej. Bloques en 1 columna en móvil) el 30% recién entraba
      // tras scrollear mucho → la sección quedaba invisible ("scroll vacío") y
      // aparecía de golpe. Con `margin` el trigger es independiente de la altura.
      viewport={{ once: true, margin: '0px 0px -100px 0px' }}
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
