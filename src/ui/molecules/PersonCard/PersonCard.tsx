/**
 * PersonCard — MOLECULE.
 *
 * Shows a person (or couple) with their role and optional extra line. Domain
 * agnostic: used for the directiva and the block presidents. Optional avatar
 * placeholder for an elegant photo slot.
 */

import { ImagePlaceholder } from '@/ui/atoms/ImagePlaceholder'
import { Badge } from '@/ui/atoms/Badge'

export interface PersonCardProps {
  name: string
  role?: string
  note?: string
  /** Optional small tag (e.g. "Por confirmar"). */
  tag?: string
  /** Show an avatar placeholder above the name. */
  withAvatar?: boolean
}

export function PersonCard({ name, role, note, tag, withAvatar }: PersonCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-line bg-surface-2/70 p-6 text-center">
      {withAvatar && (
        <ImagePlaceholder
          label="Foto"
          className="mx-auto aspect-square w-24 rounded-full"
        />
      )}
      {role && (
        <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          {role}
        </p>
      )}
      <p className="font-display text-lg font-semibold text-content">{name}</p>
      {note && <p className="text-sm text-muted">{note}</p>}
      {tag && (
        <span className="mt-1">
          <Badge variant="outline">{tag}</Badge>
        </span>
      )}
    </article>
  )
}
