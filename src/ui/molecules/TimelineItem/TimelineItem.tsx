/**
 * TimelineItem — MOLECULE.
 *
 * One row in a vertical timeline: time + activity (+ optional detail). Highlight
 * marks key moments. Domain agnostic. Renders a gold node + connecting line.
 */

export interface TimelineItemProps {
  time?: string
  title: string
  detail?: string
  highlight?: boolean
  /** Hide the connector line on the last item. */
  last?: boolean
}

export function TimelineItem({
  time,
  title,
  detail,
  highlight,
  last,
}: TimelineItemProps) {
  return (
    <li className="relative flex gap-4 pb-8 last:pb-0">
      {/* Node + line */}
      <div className="flex flex-col items-center">
        <span
          className={`mt-1 h-3 w-3 shrink-0 rounded-full ring-4 ring-surface ${highlight ? 'bg-accent' : 'bg-gold-700'}`}
        />
        {!last && <span className="mt-1 w-px grow bg-line" />}
      </div>

      <div className="flex flex-col gap-1 pb-2">
        {time && (
          <span className="text-xs font-semibold tracking-wide text-accent uppercase">
            {time}
          </span>
        )}
        <p
          className={`font-medium text-content ${highlight ? 'font-display text-lg' : ''}`}
        >
          {title}
        </p>
        {detail && <p className="text-sm text-muted">{detail}</p>}
      </div>
    </li>
  )
}
