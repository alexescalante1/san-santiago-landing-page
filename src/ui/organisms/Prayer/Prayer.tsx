/**
 * Prayer (Oración) — ORGANISM.
 *
 * Devotional section: the saint's image placeholder beside the prayer text.
 * Uses the guinda accent sparingly for the devotional tone.
 */

import { FESTIVAL } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { ImagePlaceholder } from '@/ui/atoms/ImagePlaceholder'

export function Prayer() {
  const { prayer } = FESTIVAL

  return (
    <Section id="oracion" alt>
      <div className="flex flex-col items-center gap-12">
        <SectionHeading eyebrow="Devoción" title={prayer.title} />

        <div className="grid w-full items-center gap-10 md:grid-cols-[2fr_3fr]">
          {prayer.image ? (
            <img
              src={prayer.image}
              alt={prayer.imageCaption}
              loading="lazy"
              className="mx-auto aspect-square w-full max-w-xs rounded-2xl border border-line object-cover"
            />
          ) : (
            <ImagePlaceholder
              label={prayer.imageCaption}
              className="mx-auto aspect-[4/5] w-full max-w-xs"
            />
          )}

          <blockquote className="border-l-2 border-guinda-600/60 pl-6">
            <p className="font-display text-lg leading-relaxed text-content italic sm:text-xl">
              {prayer.body}
            </p>
            <footer className="mt-4 text-sm tracking-wide text-accent uppercase">
              {prayer.imageCaption}
            </footer>
          </blockquote>
        </div>
      </div>
    </Section>
  )
}
