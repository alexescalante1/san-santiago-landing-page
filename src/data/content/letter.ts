/**
 * Agradecimiento (transcripción del texto oficial de la invitación 2026).
 *
 * La invitación física 2026 no trae una carta formal de invitación, sino un
 * texto de "Agradecimiento" firmado por los Presidentes. Se transcribe aquí
 * (grafía normalizada para lectura web: "uds" → "ustedes", "fé" → "fe").
 */

import type { InvitationLetter } from '../types/festival'

export const INVITATION_LETTER: InvitationLetter = {
  heading: 'Agradecimiento',
  subheading: 'A nuestros fieles devotos, familiares y amigos',
  paragraphs: [
    'Nuestro agradecimiento infinito a cada uno de ustedes, fieles devotos, ' +
      'familiares y amigos que este año nos acompañan; gracias por haber hecho ' +
      'posible esta fiesta que renovará nuestra fe en nuestro Santo Patrón ' +
      'Santiago Apóstol, esperando que estos días hayan sido de su total agrado.',
    'Gracias, y que el próximo año vuelva a reunirnos y a seguir la devoción, ' +
      'nuestras plegarias y nuestras creencias, y que el Santo Patrón Santiago ' +
      'Apóstol colme de mil bendiciones a cada uno de ustedes, con mucho amor, ' +
      'cariño y eterno agradecimiento.',
  ],
  signoff: 'Att. Presidentes 2026',
}
