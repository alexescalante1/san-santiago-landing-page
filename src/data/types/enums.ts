/**
 * Domain enums for the festival data layer.
 *
 * Enums model closed sets of values. They live in `types/` because they are part
 * of the schema, not the values.
 */

/** Type of folk dance the group performs. */
export enum DanceType {
  Morenada = 'morenada',
}

/** Kind of musical group / band. */
export enum BandKind {
  /** Brass band / orchestra band (banda de bronces). */
  Brass = 'brass',
  /** Cumbia / tropical group. */
  Cumbia = 'cumbia',
  /** Orchestra. */
  Orchestra = 'orchestra',
  /** Folk / traditional troupe. */
  Folk = 'folk',
}
