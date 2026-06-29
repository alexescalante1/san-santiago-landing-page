/**
 * Presidents (Presidentes) — ORGANISM.
 *
 * The hosting board for the current management.
 */

import { FESTIVAL } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { PersonCard } from '@/ui/molecules/PersonCard'

export function Presidents() {
  const { current } = FESTIVAL.directiva
  const childrenNote =
    current.children && current.children.length > 0
      ? `e hijos: ${current.children.join(', ')}`
      : undefined

  return (
    <Section id="presidentes">
      <div className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow={`Gestión ${FESTIVAL.year}`}
          title="Presidentes"
          subtitle="Anfitriones de la festividad en honor al Apóstol Santiago."
        />

        <div className="grid w-full max-w-3xl gap-6 sm:grid-cols-2">
          <PersonCard
            withAvatar
            role="Presidente"
            name={current.president}
            note={childrenNote}
          />
          {current.presidenta && (
            <PersonCard withAvatar role="Presidenta" name={current.presidenta} />
          )}
        </div>
      </div>
    </Section>
  )
}
