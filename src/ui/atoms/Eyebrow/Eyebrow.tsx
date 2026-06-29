/**
 * Eyebrow — ATOM.
 *
 * Small uppercase, wide-tracked label shown above a section title. Domain
 * agnostic. Uses the semantic accent token so it adapts to light/dark.
 */

export interface EyebrowProps {
  children: React.ReactNode
  className?: string
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <span
      className={`text-xs font-semibold tracking-[0.3em] text-accent uppercase ${className ?? ''}`}
    >
      {children}
    </span>
  )
}
