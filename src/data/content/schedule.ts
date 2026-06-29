/**
 * Schedule (2024 invitation data): preliminary events + four central days.
 *
 * NOTE: 2024 sample data. Update dates/activities for the current year.
 */

import type { PreliminaryEvent, ScheduleDay } from '../types/festival'

export const PRELIMINARY_EVENTS: PreliminaryEvent[] = [
  {
    date: 'Sábado 13 de julio',
    time: '6:00 p.m.',
    title:
      'Misa de salud en honor al Apóstol San Santiago (iglesia del C.P. Jayllihuaya)',
  },
  { date: 'Miércoles 17 de julio', time: '6:00 p.m.', title: 'Ensayo general' },
  { date: 'Sábado 20 de julio', time: '6:00 p.m.', title: 'Ensayo general' },
  { date: 'Miércoles 24 de julio', time: '6:00 p.m.', title: 'Ensayo general' },
  { date: 'Viernes 26 de julio', time: '6:00 p.m.', title: 'Ensayo general' },
  {
    date: 'Sábado 27 de julio',
    time: '9:00 a.m.',
    title: 'Entrega de trajes (domicilio del presidente) y ensayo final',
  },
]

export const SCHEDULE: ScheduleDay[] = [
  {
    weekday: 'Domingo',
    date: '28 de julio',
    events: [
      {
        time: '6:00 p.m.',
        title: 'Recepción a la banda',
        detail:
          'Ofrecida por el Bloque Poderosos Kharisiris Con Fe y Elegancia (Banda La Grande)',
      },
      {
        time: '7:00 p.m.',
        title: 'Cena',
        detail:
          'Ofrecida por el Bloque Poderosos Kharisiris Con Fe y Elegancia (Banda La Grande)',
      },
      {
        time: '8:00 p.m.',
        title: 'Gran parada por víspera en honor al Apóstol San Santiago',
        highlight: true,
      },
    ],
  },
  {
    weekday: 'Lunes',
    date: '29 de julio',
    events: [
      {
        time: '7:00 a.m.',
        title: 'Desayuno',
        detail: 'Ofrecido por el Bloque La Gran Familia (Banda La Grande)',
      },
      {
        time: '10:00 a.m.',
        title: 'Solemne misa y procesión en honor al Apóstol San Santiago',
        highlight: true,
      },
      {
        title: 'Almuerzo de confraternidad ofrecido por el presidente',
      },
      {
        time: '2:00 p.m.',
        title:
          'Gran parada y participación de La Poderosa y Única Morenada Central Jayllihuaya',
        highlight: true,
      },
    ],
  },
  {
    weekday: 'Martes',
    date: '30 de julio',
    events: [
      {
        time: '7:00 a.m.',
        title: 'Desayuno',
        detail: 'Ofrecido por el Bloque Suma Chuymanis (Banda La Grande)',
      },
      {
        time: '10:00 a.m.',
        title: 'Concentración para el concurso de trajes de luces',
        detail: 'Domicilio del presidente',
      },
      { time: '1:00 p.m.', title: 'Almuerzo ofrecido por el presidente' },
      {
        time: '6:00 p.m.',
        title: 'Cena',
        detail:
          'Ofrecida por el Bloque Súper Compadres y Sus Cholitas Caprichositas (Banda La Grande)',
      },
    ],
  },
  {
    weekday: 'Miércoles',
    date: '31 de julio',
    events: [
      { time: '12:00 p.m.', title: 'Almuerzo ofrecido por el presidente' },
      { time: '1:00 p.m.', title: 'Concentración de los bloques y danzarines' },
      { time: '2:00 p.m.', title: 'Presentación de grupos musicales del momento' },
      {
        time: '5:00 p.m.',
        title: 'Entrega de cargo al presidente 2025 (Sr. Efraín Vicente Mamani Mamani)',
        highlight: true,
      },
    ],
  },
]
