/**
 * Festival root (the source of truth).
 *
 * Composes the per-domain content into a single `FESTIVAL` object validated
 * against the `Festival` interface. Edit each piece in its own content file.
 *
 * Datos de la invitación física oficial 2026 (ver
 * invitacion_fisica/TRANSCRIPCION-INVITACION-2026.md).
 */

import type { Festival } from '../types/festival'
import {
  DANCE_TYPE,
  EVENT_DATES_LABEL,
  GROUP_NAME,
  LOCATION,
  PATRON_SAINT,
  TAGLINE,
  YEAR,
} from './identity'
import { DIRECTIVA } from './directiva'
import { PRAYER } from './prayer'
import { INVITATION_LETTER } from './letter'
import { PRELIMINARY_EVENTS, SCHEDULE } from './schedule'
import { BLOCKS } from './blocks'
import { MAIN_BAND, MUSICAL_GROUPS } from './bands'

export const FESTIVAL: Festival = {
  groupName: GROUP_NAME,
  danceType: DANCE_TYPE,
  patronSaint: PATRON_SAINT,
  tagline: TAGLINE,
  year: YEAR,
  eventDatesLabel: EVENT_DATES_LABEL,
  location: LOCATION,
  directiva: DIRECTIVA,
  prayer: PRAYER,
  invitationLetter: INVITATION_LETTER,
  preliminaryEvents: PRELIMINARY_EVENTS,
  schedule: SCHEDULE,
  blocks: BLOCKS,
  mainBand: MAIN_BAND,
  musicalGroups: MUSICAL_GROUPS,
}
