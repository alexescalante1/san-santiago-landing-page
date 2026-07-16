/**
 * Bands and musical groups (2026 invitation data — official printed invitation).
 *
 * Banda principal: "La Grande" de Rufo Condori.
 * Amenizan: Romanza, Las Reynas del Sur y Su Magestad Deysi de la Cruz.
 * (La retreta del miércoles 29 la ofrece la "Banda Orquesta La Grande de Puno";
 *  esa mención vive en el cronograma, no como grupo que ameniza.)
 *
 * NOTE: actualizar las bandas/grupos contratados para el año vigente.
 */

import { BandKind } from '../types/enums'
import type { Band, MusicalGroup } from '../types/festival'

export const MAIN_BAND: Band = {
  name: 'Institución Musical Banda Orquesta "La Grande"',
  role: 'Banda principal',
  director: 'Rufo Condori',
  image: '/img/amenizan/banda-la-grande.webp',
}

export const MUSICAL_GROUPS: MusicalGroup[] = [
  { name: 'Romanza', kind: BandKind.Cumbia, image: '/img/amenizan/romanza.webp' },
  {
    name: 'Las Reynas del Sur',
    kind: BandKind.Cumbia,
    image: '/img/amenizan/las-reynas-del-sur.webp',
  },
  {
    name: 'Su Magestad Deysi de la Cruz',
    kind: BandKind.Cumbia,
    image: '/img/amenizan/deysi-de-la-cruz.webp',
  },
]
