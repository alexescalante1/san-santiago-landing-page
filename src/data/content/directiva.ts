/**
 * Board / leadership (gestión 2026).
 *
 * El presidente entrante no se conoce: es un misterio que se resuelve al
 * finalizar la gestión, por eso no se modela aquí.
 */

import type { Directiva } from '../types/festival'

export const DIRECTIVA: Directiva = {
  current: {
    president: 'Sr. Enrique Escalante Choque',
    presidenta: 'Sra. Lourdes Maron Mamani',
    children: ['Alex', 'Mirian', 'Mariluz'],
  },
}
