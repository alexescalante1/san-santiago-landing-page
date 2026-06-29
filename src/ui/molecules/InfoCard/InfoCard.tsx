/**
 * InfoCard — MOLECULE.
 *
 * Combines a title + description with an optional Badge (an atom). Still domain
 * agnostic: it takes generic props, so it can show a band, a schedule item, etc.
 */

import { Badge } from '@/ui/atoms/Badge'
import { CornerFrame } from '@/ui/atoms/CornerFrame'

export interface InfoCardProps {
  title: string
  description?: string
  /** Optional label rendered as a Badge. */
  tag?: string
}

export function InfoCard({ title, description, tag }: InfoCardProps) {
  return (
    <CornerFrame className="flex flex-col gap-2 p-6 text-left">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-xl font-semibold text-content">
          {title}
        </h3>
        {tag && <Badge variant="gold">{tag}</Badge>}
      </div>
      {description && <p className="text-sm text-muted">{description}</p>}
    </CornerFrame>
  )
}
