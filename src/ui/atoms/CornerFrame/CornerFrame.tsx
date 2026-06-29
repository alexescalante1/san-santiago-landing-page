/**
 * CornerFrame — ATOM.
 *
 * Minimalist, "open" frame: thin gold L-shaped lines marking the corners instead
 * of a closed card (no full border, no filled background). By default only the
 * two opposite corners on a diagonal are drawn (top-left + bottom-right) for a
 * more elegant, abstract feel. Domain agnostic.
 *
 * Add your own padding via `className` (e.g. "p-6") so content clears the corners.
 */

export interface CornerFrameProps {
  children: React.ReactNode
  /** Which corners to draw. Default: the top-left/bottom-right diagonal. */
  corners?: 'diagonal' | 'all'
  /** Use the accent color for the corners (e.g. featured items). */
  accent?: boolean
  /** Corner length in px. */
  size?: number
  className?: string
}

export function CornerFrame({
  children,
  corners = 'diagonal',
  accent = false,
  size = 28,
  className,
}: CornerFrameProps) {
  const color = accent ? 'border-accent/80' : 'border-gold-500/60'
  const corner = 'pointer-events-none absolute'
  const dim = { width: size, height: size }
  const showAll = corners === 'all'

  return (
    <div className={`relative ${className ?? ''}`}>
      {/* Diagonal pair (always shown) */}
      <span aria-hidden className={`${corner} top-0 left-0 border-t border-l ${color}`} style={dim} />
      <span aria-hidden className={`${corner} right-0 bottom-0 border-r border-b ${color}`} style={dim} />

      {/* The other diagonal (only when corners="all") */}
      {showAll && (
        <>
          <span aria-hidden className={`${corner} top-0 right-0 border-t border-r ${color}`} style={dim} />
          <span aria-hidden className={`${corner} bottom-0 left-0 border-b border-l ${color}`} style={dim} />
        </>
      )}

      {children}
    </div>
  )
}
