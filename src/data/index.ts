/**
 * Public API of the data layer.
 *
 * The UI layer imports ONLY from here (`@/data`), never from internal paths like
 * `@/data/content/festival`. This keeps the data layer's internal structure free
 * to change without breaking the UI.
 */

// Enums
export { BandKind, DanceType } from './types/enums'

// Types (contracts)
export type {
  Festival,
  Location,
  Anniversary,
  PresidentialCouple,
  IncomingPresident,
  Directiva,
  Prayer,
  InvitationLetter,
  PreliminaryEvent,
  ScheduleEvent,
  ScheduleDay,
  Block,
  Band,
  MusicalGroup,
  Choreographer,
  Credits,
} from './types/festival'

// Content (values)
export { FESTIVAL } from './content/festival'
