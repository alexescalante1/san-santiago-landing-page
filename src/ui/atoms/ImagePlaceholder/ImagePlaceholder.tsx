/**
 * ImagePlaceholder — ATOM.
 *
 * An elegant stand-in for a future photo: warm gold gradient + a centered greca
 * motif and optional label. Fills its container; control size/ratio via
 * `className` from the parent (e.g. "aspect-[4/5]"). Domain agnostic.
 */

import { GrecaDivider } from '@/ui/atoms/GrecaDivider'

export interface ImagePlaceholderProps {
  /** Optional caption shown under the motif (e.g. "Foto del Santo Patrón"). */
  label?: string
  className?: string
}

export function ImagePlaceholder({ label, className }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label ?? 'Imagen pendiente'}
      className={`flex flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-gold-700/30 via-gold-500/15 to-surface-2 ${className ?? ''}`}
    >
      <GrecaDivider className="w-28 text-gold-400/70" />
      {label && (
        <span className="px-6 text-center text-xs tracking-wide text-muted uppercase">
          {label}
        </span>
      )}
    </div>
  )
}
