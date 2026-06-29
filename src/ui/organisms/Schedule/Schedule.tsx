/**
 * Schedule (Cronograma) — ORGANISM.
 *
 * Preliminary acts + a day selector for the four central days, each rendered as
 * a vertical timeline. Local UI state picks the active day.
 */

import { useState } from 'react'
import { FESTIVAL } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { TimelineItem } from '@/ui/molecules/TimelineItem'
import { CornerFrame } from '@/ui/atoms/CornerFrame'

export function Schedule() {
  const { preliminaryEvents, schedule } = FESTIVAL
  const [activeDay, setActiveDay] = useState(0)
  const day = schedule[activeDay]

  return (
    <Section id="programa">
      <div className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow={`Programa ${FESTIVAL.year}`}
          title="Cronograma"
          subtitle="Actos religiosos y festivos en honor al Apóstol San Santiago."
        />

        {/* Preliminary acts */}
        <CornerFrame className="w-full max-w-3xl p-6">
          <h3 className="mb-4 font-display text-lg font-semibold text-content">
            Actos previos
          </h3>
          <ul className="flex flex-col divide-y divide-line">
            {preliminaryEvents.map((ev) => (
              <li
                key={`${ev.date}-${ev.title}`}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="w-44 shrink-0 text-sm font-medium text-accent">
                  {ev.date}
                </span>
                <span className="w-20 shrink-0 text-sm text-muted">{ev.time}</span>
                <span className="text-sm text-content">{ev.title}</span>
              </li>
            ))}
          </ul>
        </CornerFrame>

        {/* Day selector */}
        <div className="flex w-full max-w-3xl flex-wrap justify-center gap-2">
          {schedule.map((d, i) => {
            const active = i === activeDay
            return (
              <button
                key={d.date}
                type="button"
                onClick={() => setActiveDay(i)}
                aria-pressed={active}
                className={`flex flex-col items-center rounded-xl border px-5 py-2 transition-colors ${
                  active
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-line text-muted hover:text-accent'
                }`}
              >
                <span className="text-xs tracking-wide uppercase">{d.weekday}</span>
                <span className="font-display text-base font-semibold">{d.date}</span>
              </button>
            )
          })}
        </div>

        {/* Selected day timeline */}
        <div className="w-full max-w-2xl">
          <ol className="flex flex-col">
            {day.events.map((ev, i) => (
              <TimelineItem
                key={`${ev.title}-${i}`}
                time={ev.time}
                title={ev.title}
                detail={ev.detail}
                highlight={ev.highlight}
                last={i === day.events.length - 1}
              />
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
