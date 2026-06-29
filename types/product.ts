// ============================================================
// SCOOPZZ! — Product Types
// ============================================================

import type { CATEGORY_COLORS } from '@/data/flavors'

// ------------------------------------------------------------------
// Category
// ------------------------------------------------------------------

export type CategoryId =
  | 'classic-hits'
  | 'fruity-fresh'
  | 'indulge-mode'
  | 'weird-wild'
  | 'seasonal'

export interface ProductCategory {
  id: CategoryId
  name: string
  color: string // from CATEGORY_COLORS
}

// ------------------------------------------------------------------
// Serving Format
// ------------------------------------------------------------------

export type FormatId =
  | 'cup'
  | 'cone'
  | 'sundae'
  | 'milkshake'
  | 'float'
  | 'affogato'
  | 'sandwich'

export type FormatIcon =
  | 'cup'
  | 'cone'
  | 'star'
  | 'glass'
  | 'bubble'
  | 'coffee'
  | 'layers'

export interface ServingFormat {
  id: FormatId
  name: string
  basePriceAdd: number // added on top of scoop price
  icon: FormatIcon
}

// ------------------------------------------------------------------
// Flavor
// ------------------------------------------------------------------

export interface Flavor {
  id: string
  name: string
  category: CategoryId
  description?: string
  isActive: boolean
  isSeasonal: boolean
}

// ------------------------------------------------------------------
// Topping
// ------------------------------------------------------------------

export type ToppingGroupId =
  | 'crunch'
  | 'sauce'
  | 'fresh-fruit'
  | 'whipped-cream'
  | 'mochi-bits'

export interface Topping {
  id: string
  name: string
  price: number
  groupId: ToppingGroupId
}

export interface ToppingGroup {
  id: ToppingGroupId
  name: string
  items: Topping[]
}

// ------------------------------------------------------------------
// Product
// ------------------------------------------------------------------

export interface Product {
  id: string
  name: string
  slug: string
  categoryId: CategoryId
  formatIds: FormatId[]     // which formats this product is available in
  description: string
  basePrice: number         // base price before format upcharge
  imageUrl?: string         // optional; use colored placeholder for demo
  featured: boolean
  isAvailable: boolean
}

// ------------------------------------------------------------------
// Custom Order
// ------------------------------------------------------------------

export type CustomOrderTypeId = 'ice-cream-cake' | 'scoop-box' | 'catering-booth'

export interface CustomOrderType {
  id: CustomOrderTypeId
  name: string
  description: string
  startingPrice: number
  leadTimeDays: number
  sizes?: string[]
  options?: string[]
  eventTypes?: string[]
}

// ------------------------------------------------------------------
// Scoop Builder
// ------------------------------------------------------------------

export type ScoopCount = 1 | 2 | 3

export const SCOOP_PRICES: Record<ScoopCount, number> = {
  1: 35000,
  2: 55000,
  3: 70000,
}
