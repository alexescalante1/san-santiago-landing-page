/**
 * MusicalGroupCard — MOLECULE.
 *
 * Card for a musical group / band: promo image + name + optional tagline.
 * Uses the minimalist CornerFrame (gold corners, no closed box).
 * `featured` gives the main band accent-colored corners.
 */

import { CornerFrame } from '@/ui/atoms/CornerFrame'

export interface MusicalGroupCardProps {
  name: string
  tagline?: string
  director?: string
  featured?: boolean
  /** Public path to the group's promo image (poster). */
  image?: string
}

export function MusicalGroupCard({
  name,
  tagline,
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
      <h3 className="font-display text-xl font-semibold text-content">{name}</h3>
      {director && <p className="text-sm text-muted">Director: {director}</p>}
      {tagline && <p className="text-sm text-muted italic">«{tagline}»</p>}
    </CornerFrame>
  )
}
