// ============================================================
// SCOOPZZ! — Flavors & Category Colors
// ============================================================

import type { Flavor, CategoryId } from '@/types/product'

// ------------------------------------------------------------------
// Brand Colors
// ------------------------------------------------------------------

export const COLORS = {
  paper:      '#EDE7DC',
  paperLight: '#F7F2E9',
  ink:        '#191512',
  inkSoft:    '#3A342C',
  rust:       '#D6472B',
  orange:     '#F2612F',
  pink:       '#E8557E',
  lime:       '#B9C849',
  blue:       '#3A62B4',
  purple:     '#7A5AA8',
  yellow:     '#E7C44D',
} as const

// ------------------------------------------------------------------
// Category Color Mapping
// ------------------------------------------------------------------

export const CATEGORY_COLORS: Record<CategoryId, string> = {
  'classic-hits':  '#F2612F', // Safety orange
  'fruity-fresh':  '#E8557E', // Marker pink
  'indulge-mode':  '#7A5AA8', // Purple
  'weird-wild':    '#B9C849', // Spray lime
  'seasonal':      '#3A62B4', // Marker blue
}

export const CATEGORY_NAMES: Record<CategoryId, string> = {
  'classic-hits':  'Classic Hits',
  'fruity-fresh':  'Fruity Fresh',
  'indulge-mode':  'Indulge Mode',
  'weird-wild':    'Weird & Wild',
  'seasonal':      'Seasonal',
}

// ------------------------------------------------------------------
// Master Flavor List
// ------------------------------------------------------------------

export const FLAVORS: Flavor[] = [
  // Classic Hits
  {
    id: 'vanilla-bombastic',
    name: 'Vanilla Bombastic',
    category: 'classic-hits',
    description: 'Rich Madagascar vanilla with a bold, creamy finish.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'chocolate-thunder',
    name: 'Chocolate Thunder',
    category: 'classic-hits',
    description: 'Deep dark chocolate with a smooth, intense punch.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'strawberry-gang',
    name: 'Strawberry Gang',
    category: 'classic-hits',
    description: 'Real strawberry pieces in a bright, tangy-sweet cream.',
    isActive: true,
    isSeasonal: false,
  },

  // Fruity Fresh
  {
    id: 'mango-sticky-rice',
    name: 'Mango Sticky Rice',
    category: 'fruity-fresh',
    description: 'Ripe Harum Manis mango swirled with coconut sticky rice notes.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'lychee-rose',
    name: 'Lychee Rose',
    category: 'fruity-fresh',
    description: 'Floral lychee with a subtle hint of rose water. Delicate and refreshing.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'passion-fruit-rush',
    name: 'Passion Fruit Rush',
    category: 'fruity-fresh',
    description: 'Tropical passion fruit — sweet, tart, and totally addictive.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'watermelon-slap',
    name: 'Watermelon Slap',
    category: 'fruity-fresh',
    description: 'Crisp summer watermelon with a juicy, icy finish.',
    isActive: true,
    isSeasonal: false,
  },

  // Indulge Mode
  {
    id: 'oreo-overload',
    name: 'Oreo Overload',
    category: 'indulge-mode',
    description: 'Vanilla base packed with crushed Oreo cookies — more cookies than ice cream, honestly.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'lotus-biscoff',
    name: 'Lotus Biscoff',
    category: 'indulge-mode',
    description: 'Caramelized Biscoff cookie butter swirled into a creamy, spiced base.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'nutella-swirl',
    name: 'Nutella Swirl',
    category: 'indulge-mode',
    description: 'Creamy hazelnut chocolate ribbons through a smooth milk base.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'smores-attack',
    name: "S'mores Attack",
    category: 'indulge-mode',
    description: 'Toasted marshmallow, graham cracker bits, and chocolate fudge. Campfire in a scoop.',
    isActive: true,
    isSeasonal: false,
  },

  // Weird & Wild
  {
    id: 'ube-coconut',
    name: 'Ube Coconut',
    category: 'weird-wild',
    description: 'Purple ube jam meets toasted coconut cream. Proudly Southeast Asian.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'pandan-toasty',
    name: 'Pandan Toasty',
    category: 'weird-wild',
    description: 'Fresh pandan leaf with burnt coconut shreds. Earthy, fragrant, unexpected.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'corn-plus-cheese',
    name: 'Corn + Cheese',
    category: 'weird-wild',
    description: 'Sweet corn with salted cheese — the flavor you fear and then immediately love.',
    isActive: true,
    isSeasonal: false,
  },
  {
    id: 'salted-egg-yolk',
    name: 'Salted Egg Yolk',
    category: 'weird-wild',
    description: 'Rich, buttery salted duck egg yolk in a custardy base. Strangely perfect.',
    isActive: true,
    isSeasonal: false,
  },
]

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------

export const getFlavorById = (id: string): Flavor | undefined =>
  FLAVORS.find((f) => f.id === id)

export const getFlavorsByCategory = (category: CategoryId): Flavor[] =>
  FLAVORS.filter((f) => f.category === category)

export const CATEGORIES: CategoryId[] = [
  'classic-hits',
  'fruity-fresh',
  'indulge-mode',
  'weird-wild',
  'seasonal',
]
