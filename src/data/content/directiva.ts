/**
 * Board / leadership (gestión 2026, from the official printed invitation).
 *
 * El presidente entrante (2027) no se conoce: es un misterio que se resuelve al
 * finalizar la gestión, por eso no se modela aquí.
 */

import type { Directiva } from '../types/festival'

export const DIRECTIVA: Directiva = {
  current: {
    president: 'Sr. Enrique Escalante Choque',
    presidenta: 'Sra. Lourdes Maron Mamani',
    // Hijos de la pareja presidencial (grafía confirmada por la familia).
    children: ['Mariluz', 'Mirian', 'Alex'],
    presidentPhoto: '/img/presidentes/presidente-enrique-escalante.webp',
    presidentaPhoto: '/img/presidentes/presidenta-lourdes-maron.webp',
  },
}
