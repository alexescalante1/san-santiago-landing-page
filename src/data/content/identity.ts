/**
 * Group identity and location (2026 invitation data).
 *
 * NOTE: actualizar `year` y `eventDatesLabel` para la gestión vigente.
 * La invitación 2026 no declara aniversario ni créditos de imprenta, por eso no
 * se modelan (fidelidad a la pieza impresa).
 */

import { DanceType } from '../types/enums'
import type { Location } from '../types/festival'

export const GROUP_NAME = 'La Poderosa y Única Morenada Central Jayllihuaya'
export const DANCE_TYPE = DanceType.Morenada
export const PATRON_SAINT = 'Santiago Apóstol'
export const TAGLINE = 'En honor al Santo Patrón'
export const YEAR = 2026
export const EVENT_DATES_LABEL = '28, 29, 30 y 31 de julio'

export const LOCATION: Location = {
  venue: 'Centro Poblado de Jayllihuaya',
  city: 'Puno',
  country: 'Perú',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jayllihuaya+Puno+Per%C3%BA',
}
