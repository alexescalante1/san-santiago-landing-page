/**
 * Bands (Bandas y grupos musicales) — ORGANISM.
 *
 * Featured main band + grid of amenizing musical groups + choreographer credit.
 */

import { FESTIVAL, BandKind } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { MusicalGroupCard } from '@/ui/molecules/MusicalGroupCard'

/** Spanish label for each band kind (presentation concern → lives in UI). */
const KIND_LABEL: Record<BandKind, string> = {
  [BandKind.Brass]: 'Banda',
  [BandKind.Cumbia]: 'Cumbia',
  [BandKind.Orchestra]: 'Orquesta',
  [BandKind.Folk]: 'Folclórico',
}

export function Bands() {
  const { mainBand, musicalGroups, choreographer } = FESTIVAL

  return (
    <Section id="bandas">
      <div className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Música"
          title="Bandas y grupos musicales"
          subtitle="Quienes ponen el ritmo a la festividad."
        />

        <div className="w-full max-w-3xl">
          <MusicalGroupCard
            featured
            name={mainBand.name}
            director={mainBand.director}
            tagline={mainBand.slogan}
            kindLabel={mainBand.role}
            image={mainBand.image}
          />
        </div>

        <div className="grid w-full gap-6 sm:grid-cols-2">
          {musicalGroups.map((group) => (
            <MusicalGroupCard
              key={group.name}
              name={group.name}
              tagline={group.tagline}
              kindLabel={group.kind ? KIND_LABEL[group.kind] : undefined}
              image={group.image}
            />
          ))}
        </div>

        {choreographer && (
          <p className="text-sm text-muted">
            Coreografía:{' '}
            <span className="text-content">{choreographer.name}</span>
            {choreographer.confirmed === false && ' (por confirmar)'}
          </p>
        )}
      </div>
    </Section>
  )
}
