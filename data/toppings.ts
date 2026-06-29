// ============================================================
// SCOOPZZ! — Toppings
// ============================================================

import type { Topping, ToppingGroup } from '@/types/product'

export const TOPPING_GROUPS: ToppingGroup[] = [
  {
    id: 'crunch',
    name: 'Crunch',
    items: [
      { id: 'sprinkles',     name: 'Rainbow Sprinkles', price: 5000, groupId: 'crunch' },
      { id: 'oreo-crumbles', name: 'Oreo Crumbles',     price: 7000, groupId: 'crunch' },
      { id: 'granola',       name: 'Granola',            price: 7000, groupId: 'crunch' },
      { id: 'waffle-bits',   name: 'Waffle Bits',        price: 8000, groupId: 'crunch' },
    ],
  },
  {
    id: 'sauce',
    name: 'Sauce',
    items: [
      { id: 'choco-sauce',      name: 'Chocolate Sauce',  price: 5000, groupId: 'sauce' },
      { id: 'caramel-sauce',    name: 'Caramel Sauce',    price: 5000, groupId: 'sauce' },
      { id: 'strawberry-sauce', name: 'Strawberry Sauce', price: 5000, groupId: 'sauce' },
      { id: 'matcha-drizzle',   name: 'Matcha Drizzle',   price: 7000, groupId: 'sauce' },
    ],
  },
  {
    id: 'fresh-fruit',
    name: 'Fresh Fruit',
    items: [
      { id: 'strawberry-slices', name: 'Strawberry Slices', price: 8000, groupId: 'fresh-fruit' },
      { id: 'mango-cubes',       name: 'Mango Cubes',       price: 8000, groupId: 'fresh-fruit' },
      { id: 'banana-slices',     name: 'Banana Slices',     price: 7000, groupId: 'fresh-fruit' },
    ],
  },
  {
    id: 'whipped-cream',
    name: 'Whipped Cream',
    items: [
      { id: 'classic-whip', name: 'Classic Whip',  price: 5000, groupId: 'whipped-cream' },
      { id: 'vanilla-whip', name: 'Vanilla Whip',  price: 5000, groupId: 'whipped-cream' },
    ],
  },
  {
    id: 'mochi-bits',
    name: 'Mochi Bits',
    items: [
      { id: 'plain-mochi',      name: 'Plain Mochi',      price: 8000, groupId: 'mochi-bits' },
      { id: 'strawberry-mochi', name: 'Strawberry Mochi', price: 8000, groupId: 'mochi-bits' },
      { id: 'matcha-mochi',     name: 'Matcha Mochi',     price: 8000, groupId: 'mochi-bits' },
    ],
  },
]

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------

/** Flat list of all toppings across all groups */
export const ALL_TOPPINGS: Topping[] = TOPPING_GROUPS.flatMap((g) => g.items)

export const getToppingById = (id: string): Topping | undefined =>
  ALL_TOPPINGS.find((t) => t.id === id)

export const getToppingsByIds = (ids: string[]): Topping[] =>
  ids.map((id) => ALL_TOPPINGS.find((t) => t.id === id)).filter(Boolean) as Topping[]

export const getToppingGroupById = (id: string): ToppingGroup | undefined =>
  TOPPING_GROUPS.find((g) => g.id === id)

/** Sum of selected topping prices */
export const calcToppingTotal = (ids: string[]): number =>
  getToppingsByIds(ids).reduce((sum, t) => sum + t.price, 0)
