/**
 * Optimiza las imágenes de la invitación a WebP (calidad alta, casi sin pérdida)
 * con nombres slug web-safe. Fuente: public/IMG_INVITACION. Salida: public/img.
 *
 * Uso: node scripts/optimize-images.mjs
 */
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { mkdir, stat } from 'node:fs/promises'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PUBLIC = join(__dirname, '..', 'public')
const SRC = join(PUBLIC, 'IMG_INVITACION')
const OUT = join(PUBLIC, 'img')

const Q = 90 // WebP: visualmente sin pérdida para fotos

/** [origen relativo a IMG_INVITACION, destino relativo a public/img, ancho máx] */
const JOBS = [
  ['SAN SANTIAGO APOSTOL.png', 'santiago-apostol.webp', 1400],

  ['PRESIDENTES/ENRIQUE ESCALANTE CHOQUE.png', 'presidentes/presidente-enrique-escalante.webp', 1000],
  ['PRESIDENTES/LOURDES MARON MAMANI.png', 'presidentes/presidenta-lourdes-maron.webp', 1000],

  ['AMENIZAN/BANDA LA GRANDE.png', 'amenizan/banda-la-grande.webp', 1600],
  ['AMENIZAN/ROMANZA.png', 'amenizan/romanza.webp', 1400],
  ['AMENIZAN/LAS REYNAS DEL SUR.png', 'amenizan/las-reynas-del-sur.webp', 1400],
  ['AMENIZAN/DEYSI DE LA CRUZ.png', 'amenizan/deysi-de-la-cruz.webp', 1400],

  ['BLOQUES/1. LOS SUPER COMPADRES Y SUS CHOLITAS CAPRICHOSAS.png', 'bloques/bloque-01-super-compadres.webp', 1600],
  ['BLOQUES/2. SUMA CHUYMANIS .png', 'bloques/bloque-02-suma-chuymanis-varones.webp', 1600],
  ['BLOQUES/2. SUMA CHUYMANIS.png', 'bloques/bloque-02-suma-chuymanis-mujeres.webp', 1600],
  ['BLOQUES/3. PODEROSOS KHARISIRIS FE Y ELEGANCIA.png', 'bloques/bloque-03-poderosos-kharisiris.webp', 1600],
  ['BLOQUES/4. LOS REVELDES.png', 'bloques/bloque-04-los-rebeldes.webp', 1600],
  ['BLOQUES/5. WAYNA LISOS.jpeg', 'bloques/bloque-05-huayna-lisos.webp', 1600],
  ['BLOQUES/6. LA GRAN FAMILIA.png', 'bloques/bloque-06-la-gran-familia.webp', 1600],
  ['BLOQUES/7. CHOLITAS INCOMPARABLES.jpeg', 'bloques/bloque-07-cholitas-incomparables.webp', 1600],
  ['BLOQUES/8. LAS JOVIALES.png', 'bloques/bloque-08-las-joviales.webp', 1600],
  ['BLOQUES/9. LOS APUS MORENOS Y SUS MAMAPACHAS.png', 'bloques/bloque-09-apus-morenos.webp', 1600],
  ['BLOQUES/10. AMISTAD INTOCABLE.png', 'bloques/bloque-10-amistad-intocable.webp', 1600],
  ['BLOQUES/11. LOS INDOMABLES.png', 'bloques/bloque-11-los-indomables.webp', 1600],
]

const kb = (n) => `${(n / 1024).toFixed(0)} KB`

let srcTotal = 0
let outTotal = 0

for (const [src, dest, width] of JOBS) {
  const srcPath = join(SRC, src)
  const outPath = join(OUT, dest)
  await mkdir(dirname(outPath), { recursive: true })

  const srcSize = (await stat(srcPath)).size
  await sharp(srcPath)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: Q, effort: 6 })
    .toFile(outPath)
  const outSize = (await stat(outPath)).size

  srcTotal += srcSize
  outTotal += outSize
  const pct = (100 - (outSize / srcSize) * 100).toFixed(0)
  console.log(`✓ ${dest.padEnd(48)} ${kb(srcSize).padStart(9)} → ${kb(outSize).padStart(8)}  (-${pct}%)`)
}

console.log('─'.repeat(80))
console.log(`TOTAL: ${kb(srcTotal)} → ${kb(outTotal)}  (-${(100 - (outTotal / srcTotal) * 100).toFixed(0)}%)  · ${JOBS.length} imágenes`)
