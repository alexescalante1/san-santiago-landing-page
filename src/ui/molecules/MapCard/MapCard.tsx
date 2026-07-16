/**
 * MapCard — MOLECULE.
 *
 * Location card: venue/city and a button that opens the location in Google Maps.
 * Domain agnostic (takes plain props).
 */

import { IconLabel, PinIcon } from '@/ui/atoms/IconLabel'

export interface MapCardProps {
  venue: string
  city: string
  country: string
  mapUrl?: string
}

export function MapCard({ venue, city, country, mapUrl }: MapCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface-2/70">
      <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <IconLabel icon={<PinIcon />} className="font-display text-lg text-content">
            {venue}
          </IconLabel>
          <p className="text-sm text-muted">
            {city}, {country}
          </p>
        </div>
        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
          >
            Ver en Google Maps
          </a>
        )}
      </div>
    </div>
  )
}
