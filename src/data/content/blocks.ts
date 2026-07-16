/**
 * Dance blocks / sub-groups (2026 invitation data — official printed invitation).
 *
 * Son 11 bloques. "Suma Chuymanis" lleva DOS fotos (el contingente de varones y
 * el de mujeres), pero es UN solo bloque con el mismo presidente. Los nombres
 * completos vienen de las fotos oficiales del grupo (los tiles impresos los
 * abreviaban).
 *
 * NOTE: los bloques y presidentes pueden cambiar cada año.
 */

import type { Block } from '../types/festival'

export const BLOCKS: Block[] = [
  {
    order: 1,
    name: 'Los Super Compadres y Sus Cholitas Caprichosas',
    presidents: 'Pte. Néstor Tula y Esposa',
    images: ['/img/bloques/bloque-01-super-compadres.webp'],
  },
  {
    order: 2,
    name: 'Suma Chuymanis',
    presidents: 'Pte. Braulio Mamani y Esposa',
    images: [
      '/img/bloques/bloque-02-suma-chuymanis-varones.webp',
      '/img/bloques/bloque-02-suma-chuymanis-mujeres.webp',
    ],
  },
  {
    order: 3,
    name: 'Poderosos Kharisiris Fe y Elegancia',
    presidents: 'Pte. Joel Mamani y Esposa',
    images: ['/img/bloques/bloque-03-poderosos-kharisiris.webp'],
  },
  {
    order: 4,
    name: 'Los Rebeldes',
    presidents: 'Pte. Alan Rubén y Esposa',
    images: ['/img/bloques/bloque-04-los-rebeldes.webp'],
  },
  {
    order: 5,
    name: 'Huayna Lisos',
    presidents: 'Srta. Roxana Quispe',
    images: ['/img/bloques/bloque-05-huayna-lisos.webp'],
  },
  {
    order: 6,
    name: 'La Gran Familia',
    presidents: 'Pte. Jhon Ramos y Esposa',
    images: ['/img/bloques/bloque-06-la-gran-familia.webp'],
  },
  {
    order: 7,
    name: 'Cholitas Incomparables',
    presidents: 'Pta. María R. Pino',
    images: ['/img/bloques/bloque-07-cholitas-incomparables.webp'],
  },
  {
    order: 8,
    name: 'Las Joviales',
    presidents: 'Pta. Gloria Catari',
    images: ['/img/bloques/bloque-08-las-joviales.webp'],
  },
  {
    order: 9,
    name: 'Los Apus Morenos y Sus Mamapachas',
    presidents: 'Pte. Rufo Choque y Esposa',
    images: ['/img/bloques/bloque-09-apus-morenos.webp'],
  },
  {
    order: 10,
    name: 'Amistad Intocable',
    presidents: 'Pte. Yonatan Tula y Esposa',
    images: ['/img/bloques/bloque-10-amistad-intocable.webp'],
  },
  {
    order: 11,
    name: 'Los Indomables',
    presidents: 'Pta. Rosabel Maron',
    images: ['/img/bloques/bloque-11-los-indomables.webp'],
  },
]
