/**
 * Section — TEMPLATE.
 *
 * Consistent vertical rhythm + structure for every landing section: an anchor
 * `id`, max-width container, padding, optional alternate background, and a
 * built-in reveal. Domain agnostic — composes layout only.
 */

import { Reveal } from '@/ui/atoms/Reveal'

export interface SectionProps {
  /** Anchor id used by the navbar (e.g. "oracion"). */
  id: string
  children: React.ReactNode
  /** Use the secondary surface as background (for alternating sections). */
  alt?: boolean
  className?: string
}

export function Section({ id, children, alt = false, className }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-6 py-20 sm:py-28 ${alt ? 'bg-surface-2' : 'bg-surface'} ${className ?? ''}`}
    >
      <Reveal className="mx-auto w-full max-w-5xl">{children}</Reveal>
    </section>
  )
}
