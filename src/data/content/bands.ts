/**
 * Bands and musical groups (2024 invitation data).
 *
 * NOTE: 2024 sample data. Update the contracted bands/groups for the current year.
 */

import { BandKind } from '../types/enums'
import type { Band, Choreographer, MusicalGroup } from '../types/festival'

export const MAIN_BAND: Band = {
  name: 'Institución Musical Banda Orquesta "La Grande Internacional"',
  role: 'Banda principal',
  director: 'Lic. Tony Cancino',
  slogan: 'Date el gusto de bailar con la mejor',
}

export const MUSICAL_GROUPS: MusicalGroup[] = [
  {
    name: 'Rosa María del Perú',
    tagline: 'Las Sensuales del Sentimiento Huanca',
    kind: BandKind.Cumbia,
  },
  {
    name: 'Agrupación Sabrosos de Yony Condori',
    tagline: 'Kumbre — Sonido y Luces',
    kind: BandKind.Cumbia,
  },
  { name: 'Romanza', kind: BandKind.Cumbia },
  { name: 'Johnny Rollano y su Grupo Enlace', kind: BandKind.Cumbia },
]

export const CHOREOGRAPHER: Choreographer = {
  name: 'Adolfo Chaucha',
  confirmed: false,
}
