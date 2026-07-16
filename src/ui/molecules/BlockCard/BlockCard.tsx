/**
 * BlockCard — MOLECULE.
 *
 * Card for a dance block: photo(s) + name + presidents.
 * Domain agnostic (takes plain props). Marks unconfirmed blocks with a tag.
 */

import { ImagePlaceholder } from '@/ui/atoms/ImagePlaceholder'
import { Badge } from '@/ui/atoms/Badge'

export interface BlockCardProps {
  name: string
  presidents: string
  confirmed?: boolean
  /** One photo for most blocks; two for "Suma Chuymanis" (varones + mujeres). */
  images?: string[]
}

export function BlockCard({
  name,
  presidents,
  confirmed = true,
  images,
}: BlockCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-lg">
      {images && images.length > 0 ? (
        <div
          className={`grid aspect-[4/3] w-full gap-0.5 ${
            images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={images.length > 1 ? `${name} (${i === 0 ? 'varones' : 'mujeres'})` : name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ))}
        </div>
      ) : (
        <ImagePlaceholder label="Foto del bloque" className="aspect-[4/3] w-full" />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-content">{name}</h3>
          {!confirmed && <Badge variant="outline">Por confirmar</Badge>}
        </div>
        <p className="text-sm text-muted">{presidents}</p>
      </div>
    </article>
  )
}
