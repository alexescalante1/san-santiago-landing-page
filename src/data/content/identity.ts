/**
 * Group identity, location and anniversary (2024 invitation data).
 *
 * NOTE: 2024 sample data. Update `year`, `eventDatesLabel` and `anniversary`
 * for the current management before publishing.
 */

import { DanceType } from '../types/enums'
import type { Anniversary, Location } from '../types/festival'

export const GROUP_NAME = 'La Poderosa y Única Morenada Central Jayllihuaya'
export const DANCE_TYPE = DanceType.Morenada
export const PATRON_SAINT = 'Apóstol Santiago'
export const TAGLINE = 'Con Fe y Devoción al Santo Patrón'
export const YEAR = 2024
export const EVENT_DATES_LABEL = '28, 29, 30 y 31 de julio'

export const LOCATION: Location = {
  venue: 'Centro Poblado de Jayllihuaya',
  city: 'Puno',
  country: 'Perú',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jayllihuaya+Puno+Per%C3%BA',
}

export const ANNIVERSARY: Anniversary = {
  label: 'Bodas de Oro',
  managementNumber: 52,
  slogan: 'Construyendo el folklore para el Perú y el mundo',
}
