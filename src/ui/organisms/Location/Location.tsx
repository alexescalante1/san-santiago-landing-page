/**
 * Location (Ubicación) — ORGANISM.
 *
 * Where the festivity takes place, with a map placeholder + Google Maps link.
 */

import { FESTIVAL } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { MapCard } from '@/ui/molecules/MapCard'

export function Location() {
  const { location } = FESTIVAL

  return (
    <Section id="ubicacion" alt>
      <div className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Cómo llegar"
          title="Ubicación"
          subtitle="Te esperamos en el Centro Poblado de Jayllihuaya, Puno."
        />
        <div className="w-full max-w-3xl">
          <MapCard
            venue={location.venue}
            city={location.city}
            country={location.country}
            mapUrl={location.mapUrl}
          />
        </div>
      </div>
    </Section>
  )
}
