/**
 * Presidents (Presidentes) — ORGANISM.
 *
 * The hosting board for the current management + the incoming president note.
 */

import { FESTIVAL } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { PersonCard } from '@/ui/molecules/PersonCard'
import { CornerFrame } from '@/ui/atoms/CornerFrame'

export function Presidents() {
  const { current, incoming } = FESTIVAL.directiva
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

        <CornerFrame className="w-full max-w-2xl p-6 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Presidente entrante · Gestión {FESTIVAL.year + 1}
          </p>
          <p className="mt-2 font-display text-lg font-semibold text-content">
            {incoming.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            Recibe el cargo el {incoming.handoverDate}.
          </p>
        </CornerFrame>
      </div>
    </Section>
  )
}
