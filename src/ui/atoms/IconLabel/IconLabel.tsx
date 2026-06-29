/**
 * IconLabel — ATOM.
 *
 * A small inline pairing of an icon and text (e.g. a date or a place). Domain
 * agnostic: the icon is passed in as a node. Includes a few ready-made icons.
 */

export interface IconLabelProps {
  icon: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function IconLabel({ icon, children, className }: IconLabelProps) {
  return (
    <span className={`inline-flex items-center gap-2 text-sm ${className ?? ''}`}>
      <span className="text-accent" aria-hidden="true">
        {icon}
      </span>
      {children}
    </span>
  )
}

/** Calendar icon. */
export function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M3 9h18M8 2v4M16 2v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/** Map-pin icon. */
export function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
