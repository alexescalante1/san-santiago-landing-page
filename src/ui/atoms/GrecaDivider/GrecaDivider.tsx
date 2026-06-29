/**
 * GrecaDivider — ATOM.
 *
 * A decorative Andean "greca" (stepped/fret motif) used as a section divider —
 * the recurring autochthonous detail of the design. Pure SVG, domain agnostic,
 * tiles horizontally via an SVG <pattern>. Color is inherited via `text-*`.
 */

export interface GrecaDividerProps {
  className?: string
}

export function GrecaDivider({ className }: GrecaDividerProps) {
  return (
    <svg
      className={className}
      width="100%"
      height="24"
      viewBox="0 0 96 24"
      preserveAspectRatio="xMidYMid"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="greca"
          x="0"
          y="0"
          width="48"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          {/* Stepped fret motif drawn as a stroked path. */}
          <path
            d="M2 18 H14 V6 H26 V14 H38 V2 H46"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="miter"
            strokeLinecap="square"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="24" fill="url(#greca)" />
    </svg>
  )
}
