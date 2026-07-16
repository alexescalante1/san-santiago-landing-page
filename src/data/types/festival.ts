/**
 * Domain contracts (the "shape") for the festival.
 *
 * These interfaces describe WHAT the data looks like. The actual values live in
 * `data/content/`. Keep this file free of values — only types belong here.
 *
 * Modeled from the official printed 2026 invitation
 * (see invitacion_fisica/TRANSCRIPCION-INVITACION-2026.md).
 */

import type { BandKind, DanceType } from './enums'

/** Where the festivity takes place. */
export interface Location {
  /** e.g. "Centro Poblado de Jayllihuaya". */
  venue: string
  city: string
  country: string
  /** Optional Google Maps URL for the location link. */
  mapUrl?: string
}

/** Anniversary / management milestone (e.g. "Bodas de Oro — Gestión 52"). */
export interface Anniversary {
  label: string
  managementNumber: number
  slogan: string
}

/** The hosting presidential couple and their family. */
export interface PresidentialCouple {
  president: string
  presidenta?: string
  children?: string[]
  /** Public path to the president's photo (e.g. "/img/presidentes/….webp"). */
  presidentPhoto?: string
  /** Public path to the presidenta's photo. */
  presidentaPhoto?: string
}

/** Board / leadership for the current management. */
export interface Directiva {
  current: PresidentialCouple
}

/** Prayer to the patron saint. */
export interface Prayer {
  title: string
  body: string
  /** Caption shown under the saint's image. */
  imageCaption: string
  /** Public path to the saint's image (e.g. "/img/santiago-apostol.webp"). */
  image?: string
}

/** Formal invitation letter from the president. */
export interface InvitationLetter {
  heading: string
  subheading: string
  paragraphs: string[]
  /** e.g. "Att. Presidentes 2026". */
  signoff: string
}

/** A preliminary event (mass / rehearsals before the central days). */
export interface PreliminaryEvent {
  /** e.g. "Sábado 13 de julio". */
  date: string
  /** e.g. "6:00 p.m.". */
  time: string
  title: string
}

/** A single scheduled activity within a day. */
export interface ScheduleEvent {
  /** e.g. "10:00 a.m." — optional for activities without a fixed time. */
  time?: string
  title: string
  detail?: string
  /** Visually emphasize key moments (mass, procession, parades, handover). */
  highlight?: boolean
}

/** One of the central festival days. */
export interface ScheduleDay {
  /** e.g. "Domingo". */
  weekday: string
  /** e.g. "28 de julio". */
  date: string
  events: ScheduleEvent[]
}

/** A dance block (sub-group) with its own presidents. */
export interface Block {
  order: number
  name: string
  presidents: string
  /** False when presidents are still to be confirmed. */
  confirmed?: boolean
  /**
   * Public paths to the block photos. Usually one; "Suma Chuymanis" carries two
   * (the men's and the women's contingents).
   */
  images?: string[]
}

/** The main band hired for the festival. */
export interface Band {
  name: string
  role?: string
  director?: string
  slogan?: string
  /** Public path to the band's promo image. */
  image?: string
}

/** A musical group that performs / amenizes the festival. */
export interface MusicalGroup {
  name: string
  tagline?: string
  kind?: BandKind
  /** Public path to the group's promo image. */
  image?: string
}

/** Choreographer credit. */
export interface Choreographer {
  name: string
  /** False when the full name is still to be confirmed. */
  confirmed?: boolean
}

/** Printing house credit. */
export interface Credits {
  printer: string
  phone: string
  address: string
}

/**
 * Root entity for the whole landing page. The `FESTIVAL` constant in
 * `data/content/festival.ts` must satisfy this interface.
 */
export interface Festival {
  /** Official group name, e.g. "La Poderosa y Única Morenada Central Jayllihuaya". */
  groupName: string
  danceType: DanceType
  patronSaint: string
  /** Devotional tagline, e.g. "Con Fe y Devoción al Santo Patrón". */
  tagline: string
  year: number
  /** Human-readable central dates, e.g. "28, 29, 30 y 31 de julio". */
  eventDatesLabel: string
  location: Location
  /** Optional — the 2026 invitation declares no anniversary/management number. */
  anniversary?: Anniversary
  directiva: Directiva
  prayer: Prayer
  invitationLetter: InvitationLetter
  preliminaryEvents: PreliminaryEvent[]
  schedule: ScheduleDay[]
  blocks: Block[]
  mainBand: Band
  musicalGroups: MusicalGroup[]
  choreographer?: Choreographer
  /** Optional — printer credits are not present in the 2026 invitation. */
  credits?: Credits
}
