/**
 * Zodiac constellations — SHARED hard-point data (single source of truth).
 *
 * Consumed by both `Constellation` (static figures) and `ConstellationField`
 * (particles that assemble into these figures). Keeping the data here means the
 * "solid base" of constellations is defined once and never duplicated.
 *
 * Coordinates are relative star positions (x right, y down), normalized 0–1.
 * `edges` are the canonical figure lines (predefined, NOT proximity-based).
 */

export interface Star {
  x: number
  y: number
}

export interface ZodiacConstellation {
  name: string
  stars: Star[]
  edges: [number, number][]
}

export const ZODIAC: Record<string, ZodiacConstellation> = {
  aries: {
    name: 'Aries',
    stars: [
      { x: 0.92, y: 0.25 },
      { x: 0.55, y: 0.42 },
      { x: 0.45, y: 0.48 },
      { x: 0.08, y: 0.78 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  taurus: {
    name: 'Taurus',
    stars: [
      { x: 0.35, y: 0.85 },
      { x: 0.55, y: 0.6 },
      { x: 0.45, y: 0.55 },
      { x: 0.08, y: 0.12 },
      { x: 0.92, y: 0.2 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 4],
      [2, 3],
    ],
  },
  gemini: {
    name: 'Gemini',
    stars: [
      { x: 0.28, y: 0.06 },
      { x: 0.62, y: 0.12 },
      { x: 0.22, y: 0.45 },
      { x: 0.56, y: 0.5 },
      { x: 0.16, y: 0.88 },
      { x: 0.5, y: 0.92 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [2, 4],
      [1, 3],
      [3, 5],
      [2, 3],
    ],
  },
  cancer: {
    name: 'Cancer',
    stars: [
      { x: 0.2, y: 0.85 },
      { x: 0.45, y: 0.5 },
      { x: 0.5, y: 0.32 },
      { x: 0.6, y: 0.1 },
      { x: 0.8, y: 0.7 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
    ],
  },
  leo: {
    name: 'Leo',
    stars: [
      { x: 0.7, y: 0.7 },
      { x: 0.72, y: 0.55 },
      { x: 0.78, y: 0.4 },
      { x: 0.74, y: 0.28 },
      { x: 0.66, y: 0.18 },
      { x: 0.54, y: 0.22 },
      { x: 0.05, y: 0.5 },
      { x: 0.32, y: 0.55 },
      { x: 0.36, y: 0.38 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [0, 7],
      [7, 6],
      [7, 8],
      [8, 2],
    ],
  },
  virgo: {
    name: 'Virgo',
    stars: [
      { x: 0.85, y: 0.15 },
      { x: 0.5, y: 0.4 },
      { x: 0.15, y: 0.35 },
      { x: 0.55, y: 0.9 },
      { x: 0.62, y: 0.55 },
      { x: 0.32, y: 0.45 },
    ],
    edges: [
      [2, 5],
      [5, 1],
      [1, 0],
      [1, 4],
      [4, 3],
    ],
  },
  libra: {
    name: 'Libra',
    stars: [
      { x: 0.25, y: 0.55 },
      { x: 0.6, y: 0.3 },
      { x: 0.8, y: 0.5 },
      { x: 0.2, y: 0.85 },
      { x: 0.75, y: 0.85 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [0, 2],
      [0, 3],
      [2, 4],
    ],
  },
  scorpius: {
    name: 'Scorpio',
    stars: [
      { x: 0.1, y: 0.08 },
      { x: 0.22, y: 0.16 },
      { x: 0.32, y: 0.34 },
      { x: 0.36, y: 0.5 },
      { x: 0.44, y: 0.64 },
      { x: 0.57, y: 0.74 },
      { x: 0.7, y: 0.78 },
      { x: 0.8, y: 0.68 },
      { x: 0.73, y: 0.56 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
    ],
  },
  sagittarius: {
    name: 'Sagittarius',
    stars: [
      { x: 0.28, y: 0.35 },
      { x: 0.52, y: 0.25 },
      { x: 0.62, y: 0.45 },
      { x: 0.56, y: 0.7 },
      { x: 0.3, y: 0.7 },
      { x: 0.2, y: 0.5 },
      { x: 0.88, y: 0.5 },
      { x: 0.05, y: 0.42 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
      [2, 6],
      [5, 7],
    ],
  },
  capricornus: {
    name: 'Capricorn',
    stars: [
      { x: 0.08, y: 0.2 },
      { x: 0.18, y: 0.32 },
      { x: 0.5, y: 0.88 },
      { x: 0.82, y: 0.35 },
      { x: 0.92, y: 0.28 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
  aquarius: {
    name: 'Aquarius',
    stars: [
      { x: 0.45, y: 0.2 },
      { x: 0.18, y: 0.3 },
      { x: 0.6, y: 0.25 },
      { x: 0.72, y: 0.15 },
      { x: 0.7, y: 0.38 },
      { x: 0.78, y: 0.55 },
      { x: 0.65, y: 0.82 },
    ],
    edges: [
      [1, 0],
      [0, 2],
      [2, 3],
      [2, 4],
      [4, 5],
      [5, 6],
    ],
  },
  pisces: {
    name: 'Pisces',
    stars: [
      { x: 0.55, y: 0.85 },
      { x: 0.4, y: 0.6 },
      { x: 0.25, y: 0.45 },
      { x: 0.1, y: 0.28 },
      { x: 0.68, y: 0.58 },
      { x: 0.8, y: 0.38 },
      { x: 0.9, y: 0.18 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [0, 4],
      [4, 5],
      [5, 6],
    ],
  },
}

export const ZODIAC_KEYS = Object.keys(ZODIAC)

export interface Placement {
  key: string
  /** Anchor center as a fraction of the canvas (0–1). */
  cx: number
  cy: number
  /** Base size in px (scaled down on small screens). */
  scale: number
}

/** Curated anchor spots around the hero perimeter (clear of the center text). */
export const PLACEMENTS: Placement[] = [
  { key: 'aries', cx: 0.12, cy: 0.14, scale: 110 },
  { key: 'taurus', cx: 0.37, cy: 0.12, scale: 120 },
  { key: 'gemini', cx: 0.63, cy: 0.12, scale: 120 },
  { key: 'cancer', cx: 0.88, cy: 0.14, scale: 100 },
  { key: 'leo', cx: 0.08, cy: 0.42, scale: 130 },
  { key: 'virgo', cx: 0.92, cy: 0.4, scale: 130 },
  { key: 'libra', cx: 0.08, cy: 0.64, scale: 110 },
  { key: 'scorpius', cx: 0.93, cy: 0.64, scale: 140 },
  { key: 'sagittarius', cx: 0.15, cy: 0.85, scale: 120 },
  { key: 'capricornus', cx: 0.4, cy: 0.87, scale: 120 },
  { key: 'aquarius', cx: 0.62, cy: 0.86, scale: 120 },
  { key: 'pisces', cx: 0.86, cy: 0.85, scale: 120 },
]

/** Responsive scale factor used by both renderers. */
export function scaleFactor(width: number) {
  return Math.max(0.5, Math.min(1.15, width / 1280))
}
