// ============================================================
// SCOOPZZ! — Serving Formats
// ============================================================

import type { ServingFormat } from '@/types/product'

export const FORMATS: ServingFormat[] = [
  {
    id: 'cup',
    name: 'Cup',
    basePriceAdd: 0,
    icon: 'cup',
  },
  {
    id: 'cone',
    name: 'Cone',
    basePriceAdd: 3000,
    icon: 'cone',
  },
  {
    id: 'sundae',
    name: 'Sundae',
    basePriceAdd: 10000,
    icon: 'star',
  },
  {
    id: 'milkshake',
    name: 'Milkshake',
    basePriceAdd: 15000,
    icon: 'glass',
  },
  {
    id: 'float',
    name: 'Float',
    basePriceAdd: 10000,
    icon: 'bubble',
  },
  {
    id: 'affogato',
    name: 'Affogato',
    basePriceAdd: 12000,
    icon: 'coffee',
  },
  {
    id: 'sandwich',
    name: 'Ice Cream Sandwich',
    basePriceAdd: 5000,
    icon: 'layers',
  },
]

export const getFormatById = (id: string): ServingFormat | undefined =>
  FORMATS.find((f) => f.id === id)

export const FORMAT_MAP: Record<string, ServingFormat> = Object.fromEntries(
  FORMATS.map((f) => [f.id, f])
)
