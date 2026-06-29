// ============================================================
// SCOOPZZ! — Products Catalog
// ============================================================

import type { Product } from '@/types/product'

export const PRODUCTS: Product[] = [
  // ────────────────────────────────────────────────────────
  // CLASSIC HITS
  // ────────────────────────────────────────────────────────
  {
    id: 'p-001',
    name: 'Vanilla Bombastic',
    slug: 'vanilla-bombastic',
    categoryId: 'classic-hits',
    formatIds: ['cup', 'cone', 'sundae', 'milkshake', 'float', 'sandwich'],
    description: 'Rich Madagascar vanilla with a bold, creamy finish. The OG that never disappoints.',
    basePrice: 35000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-002',
    name: 'Chocolate Thunder',
    slug: 'chocolate-thunder',
    categoryId: 'classic-hits',
    formatIds: ['cup', 'cone', 'sundae', 'milkshake', 'affogato', 'sandwich'],
    description: 'Deep dark chocolate with a smooth, intense punch. For serious choco people only.',
    basePrice: 35000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-003',
    name: 'Strawberry Gang',
    slug: 'strawberry-gang',
    categoryId: 'classic-hits',
    formatIds: ['cup', 'cone', 'sundae', 'milkshake', 'float'],
    description: 'Real strawberry pieces in a bright, tangy-sweet cream. Berry season, always.',
    basePrice: 35000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // FRUITY FRESH
  // ────────────────────────────────────────────────────────
  {
    id: 'p-004',
    name: 'Mango Sticky Rice',
    slug: 'mango-sticky-rice',
    categoryId: 'fruity-fresh',
    formatIds: ['cup', 'cone', 'sundae', 'float'],
    description: "Ripe Harum Manis mango swirled with coconut sticky rice notes. Straight from Grandma's kitchen.",
    basePrice: 38000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-005',
    name: 'Lychee Rose',
    slug: 'lychee-rose',
    categoryId: 'fruity-fresh',
    formatIds: ['cup', 'cone', 'sundae', 'milkshake'],
    description: 'Floral lychee with a subtle hint of rose water. Delicate and refreshing.',
    basePrice: 38000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-006',
    name: 'Passion Fruit Rush',
    slug: 'passion-fruit-rush',
    categoryId: 'fruity-fresh',
    formatIds: ['cup', 'cone', 'float', 'milkshake'],
    description: 'Tropical passion fruit — sweet, tart, and totally addictive.',
    basePrice: 38000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-007',
    name: 'Watermelon Slap',
    slug: 'watermelon-slap',
    categoryId: 'fruity-fresh',
    formatIds: ['cup', 'cone', 'float'],
    description: 'Crisp summer watermelon with a juicy, icy finish. Slaps different.',
    basePrice: 36000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // INDULGE MODE
  // ────────────────────────────────────────────────────────
  {
    id: 'p-008',
    name: 'Oreo Overload',
    slug: 'oreo-overload',
    categoryId: 'indulge-mode',
    formatIds: ['cup', 'cone', 'sundae', 'milkshake', 'sandwich'],
    description: 'Vanilla base packed with crushed Oreo cookies. More cookies than ice cream, honestly.',
    basePrice: 40000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-009',
    name: 'Lotus Biscoff',
    slug: 'lotus-biscoff',
    categoryId: 'indulge-mode',
    formatIds: ['cup', 'cone', 'sundae', 'milkshake', 'affogato'],
    description: 'Caramelized Biscoff cookie butter swirled into a creamy, spiced base.',
    basePrice: 42000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-010',
    name: 'Nutella Swirl',
    slug: 'nutella-swirl',
    categoryId: 'indulge-mode',
    formatIds: ['cup', 'cone', 'sundae', 'milkshake', 'sandwich'],
    description: 'Creamy hazelnut chocolate ribbons through a smooth milk base. A classic.',
    basePrice: 42000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-011',
    name: "S'mores Attack",
    slug: 'smores-attack',
    categoryId: 'indulge-mode',
    formatIds: ['cup', 'cone', 'sundae'],
    description: 'Toasted marshmallow, graham cracker bits, and chocolate fudge. Campfire in a scoop.',
    basePrice: 44000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // WEIRD & WILD
  // ────────────────────────────────────────────────────────
  {
    id: 'p-012',
    name: 'Ube Coconut',
    slug: 'ube-coconut',
    categoryId: 'weird-wild',
    formatIds: ['cup', 'cone', 'sundae', 'milkshake'],
    description: 'Purple ube jam meets toasted coconut cream. Proudly Southeast Asian.',
    basePrice: 40000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-013',
    name: 'Pandan Toasty',
    slug: 'pandan-toasty',
    categoryId: 'weird-wild',
    formatIds: ['cup', 'cone', 'affogato'],
    description: 'Fresh pandan leaf with burnt coconut shreds. Earthy, fragrant, unexpected.',
    basePrice: 40000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-014',
    name: 'Corn + Cheese',
    slug: 'corn-plus-cheese',
    categoryId: 'weird-wild',
    formatIds: ['cup', 'cone'],
    description: 'Sweet corn with salted cheese — the flavor you fear and then immediately love.',
    basePrice: 40000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-015',
    name: 'Salted Egg Yolk',
    slug: 'salted-egg-yolk',
    categoryId: 'weird-wild',
    formatIds: ['cup', 'cone', 'sundae', 'sandwich'],
    description: 'Rich, buttery salted duck egg yolk in a custardy base. Strangely perfect.',
    basePrice: 44000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // SPECIALTY — Sundaes (pre-built combos)
  // ────────────────────────────────────────────────────────
  {
    id: 'p-016',
    name: 'Thunder Fudge Sundae',
    slug: 'thunder-fudge-sundae',
    categoryId: 'indulge-mode',
    formatIds: ['sundae'],
    description: 'Chocolate Thunder + Oreo Overload, smothered in hot fudge, whipped cream, and waffle bits.',
    basePrice: 65000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-017',
    name: 'Tropical Paradise Sundae',
    slug: 'tropical-paradise-sundae',
    categoryId: 'fruity-fresh',
    formatIds: ['sundae'],
    description: 'Mango Sticky Rice + Passion Fruit Rush, fresh mango cubes, strawberry sauce, coconut shreds.',
    basePrice: 70000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-018',
    name: 'Biscoff Dream Sundae',
    slug: 'biscoff-dream-sundae',
    categoryId: 'indulge-mode',
    formatIds: ['sundae'],
    description: 'Lotus Biscoff + Vanilla Bombastic, caramel sauce, Biscoff crumble, vanilla whip.',
    basePrice: 72000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // SPECIALTY — Milkshakes
  // ────────────────────────────────────────────────────────
  {
    id: 'p-019',
    name: 'Choco Brownie Shake',
    slug: 'choco-brownie-shake',
    categoryId: 'indulge-mode',
    formatIds: ['milkshake'],
    description: 'Chocolate Thunder blended thick with brownie bits and chocolate sauce.',
    basePrice: 55000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-020',
    name: 'Mango Tango Shake',
    slug: 'mango-tango-shake',
    categoryId: 'fruity-fresh',
    formatIds: ['milkshake'],
    description: 'Mango Sticky Rice blended with fresh mango chunks and coconut milk. Thick and tropical.',
    basePrice: 58000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-021',
    name: 'Vanilla Oreo Shake',
    slug: 'vanilla-oreo-shake',
    categoryId: 'classic-hits',
    formatIds: ['milkshake'],
    description: 'Vanilla Bombastic + crushed Oreos blended to perfection. The timeless combo.',
    basePrice: 55000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-022',
    name: 'Ube Latte Shake',
    slug: 'ube-latte-shake',
    categoryId: 'weird-wild',
    formatIds: ['milkshake'],
    description: 'Ube Coconut shaken with oat milk and a shot of espresso. Purple and wired.',
    basePrice: 60000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // SPECIALTY — Floats
  // ────────────────────────────────────────────────────────
  {
    id: 'p-023',
    name: 'Strawberry Soda Float',
    slug: 'strawberry-soda-float',
    categoryId: 'classic-hits',
    formatIds: ['float'],
    description: 'Strawberry Gang scooped over icy sparkling strawberry soda. Pure nostalgia.',
    basePrice: 48000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-024',
    name: 'Passion Cola Float',
    slug: 'passion-cola-float',
    categoryId: 'fruity-fresh',
    formatIds: ['float'],
    description: 'Passion Fruit Rush over cola. Retro diner meets tropical chaos.',
    basePrice: 48000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-025',
    name: 'Watermelon Soju Float',
    slug: 'watermelon-soju-float',
    categoryId: 'fruity-fresh',
    formatIds: ['float'],
    description: 'Watermelon Slap over sparkling water with a soju-inspired syrup finish. (Non-alcoholic.)',
    basePrice: 50000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // SPECIALTY — Affogato
  // ────────────────────────────────────────────────────────
  {
    id: 'p-026',
    name: 'Classic Affogato',
    slug: 'classic-affogato',
    categoryId: 'classic-hits',
    formatIds: ['affogato'],
    description: 'Vanilla Bombastic drowned in a double shot of espresso. Italian by heart.',
    basePrice: 50000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-027',
    name: 'Biscoff Affogato',
    slug: 'biscoff-affogato',
    categoryId: 'indulge-mode',
    formatIds: ['affogato'],
    description: 'Lotus Biscoff melting under hot espresso. Sweet, bitter, magnificent.',
    basePrice: 55000,
    featured: true,
    isAvailable: true,
  },
  {
    id: 'p-028',
    name: 'Pandan Affogato',
    slug: 'pandan-affogato',
    categoryId: 'weird-wild',
    formatIds: ['affogato'],
    description: 'Pandan Toasty with a single origin espresso shot. Southeast Asia hits different.',
    basePrice: 55000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // SPECIALTY — Ice Cream Sandwiches
  // ────────────────────────────────────────────────────────
  {
    id: 'p-029',
    name: 'Choco Sandwich',
    slug: 'choco-sandwich',
    categoryId: 'classic-hits',
    formatIds: ['sandwich'],
    description: 'Chocolate Thunder pressed between two chocolate wafer cookies.',
    basePrice: 40000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-030',
    name: 'Biscoff Sandwich',
    slug: 'biscoff-sandwich',
    categoryId: 'indulge-mode',
    formatIds: ['sandwich'],
    description: 'Lotus Biscoff pressed between Biscoff cookies. Double the cookie energy.',
    basePrice: 45000,
    featured: false,
    isAvailable: true,
  },
  {
    id: 'p-031',
    name: 'Ube Sandwich',
    slug: 'ube-sandwich',
    categoryId: 'weird-wild',
    formatIds: ['sandwich'],
    description: 'Ube Coconut between pandan wafer cookies. Purple excellence.',
    basePrice: 45000,
    featured: false,
    isAvailable: true,
  },

  // ────────────────────────────────────────────────────────
  // SEASONAL — initially inactive, managed by Admin
  // ────────────────────────────────────────────────────────
  {
    id: 'p-032',
    name: 'Taro Milk Tea',
    slug: 'taro-milk-tea',
    categoryId: 'seasonal',
    formatIds: ['cup', 'cone', 'milkshake'],
    description: 'Creamy taro with milk tea undertones and a hint of jasmine. Limited run.',
    basePrice: 45000,
    featured: false,
    isAvailable: false,
  },
  {
    id: 'p-033',
    name: 'Matcha Hojicha Swirl',
    slug: 'matcha-hojicha-swirl',
    categoryId: 'seasonal',
    formatIds: ['cup', 'cone', 'affogato'],
    description: 'Ceremonial matcha meets roasted hojicha in one swirled scoop. For the tea heads.',
    basePrice: 48000,
    featured: false,
    isAvailable: false,
  },
  {
    id: 'p-034',
    name: 'Durian Royale',
    slug: 'durian-royale',
    categoryId: 'seasonal',
    formatIds: ['cup', 'cone'],
    description: 'Authentic Musang King durian, no holds barred. The king is back for a limited time.',
    basePrice: 55000,
    featured: false,
    isAvailable: false,
  },
]

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------

export const getProductById = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id)

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug)

export const getProductsByCategory = (categoryId: string): Product[] =>
  PRODUCTS.filter((p) => p.categoryId === categoryId)

export const getFeaturedProducts = (): Product[] =>
  PRODUCTS.filter((p) => p.featured && p.isAvailable)

export const getAvailableProducts = (): Product[] =>
  PRODUCTS.filter((p) => p.isAvailable)
