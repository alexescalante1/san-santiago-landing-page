/**
 * Schedule (2026 invitation data — official printed "Programa General").
 *
 * Actos previos (11, 18, 19, 23, 26 y 27 de julio) + los 4 días centrales
 * (28, 29, 30 y 31 de julio). El miércoles 29 abre con la retreta del alba
 * (6:00 a.m.), antes del desayuno.
 *
 * NOTE: actualizar fechas/actividades para el año vigente.
 */

import type { PreliminaryEvent, ScheduleDay } from '../types/festival'

export const PRELIMINARY_EVENTS: PreliminaryEvent[] = [
  {
    date: 'Sábado 11 de julio',
    time: '6:30 p.m.',
    title:
      'Misa de salud en honor a Santiago Apóstol (iglesia del centro poblado de Jayllihuaya)',
  },
  { date: 'Sábado 18 de julio', time: '6:30 p.m.', title: 'Ensayo general' },
  { date: 'Domingo 19 de julio', time: '6:30 p.m.', title: 'Ensayo general' },
  { date: 'Jueves 23 de julio', time: '6:30 p.m.', title: 'Ensayo general' },
  // El impreso solo dice "Ensayo general"; los organizadores precisan que el del
  // 26 es el de coreografía.
  { date: 'Domingo 26 de julio', time: '6:30 p.m.', title: 'Ensayo general (coreografía)' },
  {
    date: 'Lunes 27 de julio',
    time: '8:00 a.m.',
    title: 'Entrega de trajes en el domicilio de los Presidentes',
  },
]

export const SCHEDULE: ScheduleDay[] = [
  {
    weekday: 'Martes',
    date: '28 de julio',
    events: [
      {
        time: '6:00 p.m.',
        title: 'Recepción a la banda "La Grande de Rufo Condori"',
        detail: 'A cargo del bloque Los Super Compadres',
      },
      {
        time: '6:30 p.m.',
        title: 'Cena ofrecida a la banda de músicos',
        detail: 'Por el bloque Los Super Compadres',
      },
      {
        time: '8:00 p.m.',
        title:
          'Gran parada por víspera en honor a nuestro Santo Patrón "Santiago Apóstol"',
        detail: 'En calidad de concurso',
        highlight: true,
      },
    ],
  },
  {
    weekday: 'Miércoles',
    date: '29 de julio',
    events: [
      {
        time: '6:00 a.m.',
        title: 'Retreta por la Banda Orquesta La Grande de Puno',
        detail: 'En las faldas del cerro "Q\'ara qullu"',
      },
      {
        time: '7:00 a.m.',
        title: 'Desayuno',
        detail: 'Ofrecido por el bloque La Gran Familia a la banda de músicos',
      },
      {
        time: '10:00 a.m.',
        title:
          'Solemne misa y procesión en honor a nuestro Santo Patrón "Santiago Apóstol"',
        highlight: true,
      },
      {
        time: '12:30 p.m.',
        title: 'Almuerzo de confraternidad',
        detail: 'Ofrecido por los Presidentes 2026',
      },
      {
        time: '2:00 p.m.',
        title:
          'Gran Parada del conjunto "Poderosa Morenada Central Jayllihuaya"',
        detail: 'En calidad de concurso',
        highlight: true,
      },
    ],
  },
  {
    weekday: 'Jueves',
    date: '30 de julio',
    events: [
      {
        time: '7:00 a.m.',
        title: 'Desayuno',
        detail: 'Ofrecido por el bloque Suma Chuymanis a la banda de músicos',
      },
      {
        time: '9:00 a.m.',
        title: 'Visita al Alferado mayor de nuestro Santo Patrón "Santiago Apóstol"',
      },
      {
        time: '12:00 m.',
        title: 'Almuerzo ofrecido por el Presidente 2026',
      },
      {
        time: '2:00 p.m.',
        title: 'Concurso de banda de músicos y danza',
        detail: '15 minutos de banda y 15 minutos de danza',
      },
    ],
  },
  {
    weekday: 'Viernes',
    date: '31 de julio',
    events: [
      {
        time: '12:30 p.m.',
        title: 'Almuerzo ofrecido por el Presidente 2026',
      },
      {
        time: '2:00 p.m.',
        title: 'Concentración de los bloques y danzarines en general',
        detail:
          'Presentación de artistas del momento en la cancha deportiva "Rey Liams" de Jayllihuaya',
      },
      {
        time: '6:00 p.m.',
        title: 'Entrega de cargo al Presidente 2027',
        highlight: true,
      },
    ],
  },
]
