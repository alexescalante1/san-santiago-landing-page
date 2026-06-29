/**
 * ParallaxImage — MOLECULE.
 *
 * An image whose vertical position drifts slightly slower than the scroll,
 * creating depth/momentum. Includes an optional dark overlay so text placed on
 * top keeps enough contrast (accessibility). Domain agnostic: takes src/alt.
 */

import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'

export interface ParallaxImageProps {
  src: string
  alt: string
  /** How far the image drifts over the full scroll, in px. */
  strength?: number
  /** Dark overlay opacity (0–1) for text legibility. */
  overlay?: number
  className?: string
}

export function ParallaxImage({
  src,
  alt,
  strength = 80,
  overlay = 0.35,
  className,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Drift from -strength to +strength across the scroll range.
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ''}`}>
      <motion.img
        src={src}
        alt={alt}
        style={reduceMotion ? undefined : { y }}
        className="absolute inset-0 h-[120%] w-full object-cover"
      />
      {overlay > 0 && (
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(31, 26, 18, ${overlay})` }}
        />
      )}
    </div>
  )
}
