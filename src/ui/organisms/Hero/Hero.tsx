/**
 * Hero — ORGANISM.
 *
 * Full-bleed opening section. Imports FESTIVAL from `@/data` and composes the
 * animation building blocks (Reveal, ParallaxImage) into a gold-on-dark hero.
 * Always rendered over a dark image overlay, so it uses fixed light palette for
 * constant contrast across themes.
 */

import { FESTIVAL } from '@/data'
import heroImg from '@/assets/hero.png'
import { Badge } from '@/ui/atoms/Badge'
import { Reveal } from '@/ui/atoms/Reveal'
import { GrecaDivider } from '@/ui/atoms/GrecaDivider'
import { ConstellationField } from '@/ui/atoms/ConstellationField'
import { IconLabel, CalendarIcon, PinIcon } from '@/ui/atoms/IconLabel'
import { ParallaxImage } from '@/ui/molecules/ParallaxImage'

export function Hero() {
  const { city, country } = FESTIVAL.location

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-28 text-center"
    >
      <ParallaxImage src={heroImg} alt="" overlay={0.5} className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gold-900/70 via-gold-800/40 to-black/85" />
      <ConstellationField className="pointer-events-none absolute inset-0 z-0 h-full w-full" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6">
        <Reveal delay={0}>
          <Badge variant="outline">Invitación · {FESTIVAL.year}</Badge>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-display text-sm tracking-[0.3em] text-gold-200 uppercase">
            {FESTIVAL.tagline}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <h1 className="font-display text-4xl font-semibold leading-tight text-gold-50 sm:text-6xl">
            {FESTIVAL.groupName}
          </h1>
        </Reveal>

        <Reveal delay={0.32}>
          <p className="max-w-xl text-lg text-gold-100">
            En honor a nuestro Santo Patrón {FESTIVAL.patronSaint}
          </p>
        </Reveal>

        <Reveal delay={0.42}>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-gold-100">
            <IconLabel icon={<CalendarIcon />}>{FESTIVAL.eventDatesLabel}</IconLabel>
            <IconLabel icon={<PinIcon />}>
              {city}, {country}
            </IconLabel>
          </div>
        </Reveal>

        <Reveal delay={0.55}>
          <a
            href="#programa"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-gold-400 px-7 py-3 text-sm font-semibold tracking-wide text-black uppercase transition-opacity hover:opacity-90"
          >
            Ver el programa
          </a>
        </Reveal>
      </div>

      <GrecaDivider className="absolute bottom-6 left-1/2 w-48 -translate-x-1/2 text-gold-300/80" />
    </section>
  )
}
