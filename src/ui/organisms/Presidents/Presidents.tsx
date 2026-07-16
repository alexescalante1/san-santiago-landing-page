/**
 * Presidents (Presidentes) — ORGANISM.
 *
 * The hosting board for the current management.
 */

import { FESTIVAL } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { PersonCard } from '@/ui/molecules/PersonCard'

/** "Mariluz, Mirian y Alex" — natural Spanish list (comma-separated + final "y"). */
function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`
}

export function Presidents() {
  const { current } = FESTIVAL.directiva
  const children = current.children ?? []

  return (
    <Section id="presidentes">
      <div className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow={`Gestión ${FESTIVAL.year}`}
          title="Presidentes"
          subtitle="Anfitriones de la festividad en honor al Apóstol Santiago."
        />

        <div className="flex w-full max-w-3xl flex-col items-center gap-6">
          <div className="grid w-full gap-6 sm:grid-cols-2">
            <PersonCard
              withAvatar
              role="Presidente"
              name={current.president}
              photo={current.presidentPhoto}
            />
            {current.presidenta && (
              <PersonCard
                withAvatar
                role="Presidenta"
                name={current.presidenta}
                photo={current.presidentaPhoto}
              />
            )}
          </div>

          {children.length > 0 && (
            <p className="text-center text-muted">
              Junto a sus hijos{' '}
              <span className="font-medium text-content">{joinNames(children)}</span>
            </p>
          )}
        </div>
      </div>
    </Section>
  )
}
