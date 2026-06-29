/**
 * Badge — ATOM.
 *
 * A minimal label pill. It knows nothing about the festival domain: it just
 * renders whatever text/variant it is given. Colors use semantic theme tokens
 * (accent/line) so the badge adapts to light and dark automatically.
 */

export type BadgeVariant = 'gold' | 'guinda' | 'outline'

export interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  gold: 'bg-accent/15 text-accent',
  guinda: 'bg-guinda-600 text-white',
  outline: 'border border-line text-accent',
}

export function Badge({ children, variant = 'gold' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium tracking-wide uppercase ${VARIANT_CLASSES[variant]}`}
    >
      {children}
    </span>
  )
}
