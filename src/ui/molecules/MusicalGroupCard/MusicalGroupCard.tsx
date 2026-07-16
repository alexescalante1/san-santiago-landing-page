/**
 * MusicalGroupCard — MOLECULE.
 *
 * Card for a musical group / band: name + optional tagline + optional kind chip.
 * Text-only → uses the minimalist CornerFrame (gold corners, no closed box).
 * `featured` gives the main band accent-colored corners.
 */

import { Badge } from '@/ui/atoms/Badge'
import { CornerFrame } from '@/ui/atoms/CornerFrame'

export interface MusicalGroupCardProps {
  name: string
  tagline?: string
  kindLabel?: string
  director?: string
  featured?: boolean
  /** Public path to the group's promo image (poster). */
  image?: string
}

export function MusicalGroupCard({
  name,
  tagline,
  kindLabel,
  director,
  featured = false,
  image,
}: MusicalGroupCardProps) {
  return (
    <CornerFrame accent={featured} className="flex h-full flex-col gap-2 p-6">
      {image && (
        <img
          src={image}
          alt={name}
          loading="lazy"
          className={`mb-3 w-full rounded-lg object-cover ${featured ? 'aspect-[2/1]' : 'aspect-[4/3]'}`}
        />
      )}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-semibold text-content">{name}</h3>
        {kindLabel && <Badge variant="gold">{kindLabel}</Badge>}
      </div>
      {director && <p className="text-sm text-muted">Director: {director}</p>}
      {tagline && <p className="text-sm text-muted italic">«{tagline}»</p>}
    </CornerFrame>
  )
}
