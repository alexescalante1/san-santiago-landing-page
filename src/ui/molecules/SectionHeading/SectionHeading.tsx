/**
 * SectionHeading — MOLECULE.
 *
 * Eyebrow + display title + optional subtitle + greca, used at the top of every
 * section for a consistent, elegant rhythm. Domain agnostic (takes text props).
 */

import { Eyebrow } from '@/ui/atoms/Eyebrow'
import { GrecaDivider } from '@/ui/atoms/GrecaDivider'

export interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  /** Center the heading (default) or align left. */
  align?: 'center' | 'left'
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const isCenter = align === 'center'
  return (
    <div
      className={`flex flex-col gap-3 ${isCenter ? 'items-center text-center' : 'items-start text-left'}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-3xl font-semibold text-content sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="max-w-2xl text-muted">{subtitle}</p>}
      <GrecaDivider
        className={`mt-2 w-24 text-gold-400/70 ${isCenter ? '' : 'self-start'}`}
      />
    </div>
  )
}
