/**
 * Blocks (Bloques) — ORGANISM.
 *
 * Grid of the dance sub-groups with their presidents.
 */

import { FESTIVAL } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { BlockCard } from '@/ui/molecules/BlockCard'

export function Blocks() {
  return (
    <Section id="bloques" alt>
      <div className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Nuestra fraternidad"
          title="Bloques"
          subtitle="Los sub-grupos que dan vida a la morenada, cada uno con sus presidentes."
        />

        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FESTIVAL.blocks.map((block) => (
            <BlockCard
              key={block.order}
              order={block.order}
              name={block.name}
              presidents={block.presidents}
              confirmed={block.confirmed}
              images={block.images}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
