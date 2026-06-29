// ============================================================
// SCOOPZZ! — Cart Types
// ============================================================

import type { FormatId, ScoopCount } from '@/types/product'

// ------------------------------------------------------------------
// Cart Item
// ------------------------------------------------------------------

export type CartItemType = 'regular' | 'builder'

export interface CartItem {
  id: string                // unique cart item id (uuid-like)
  name: string              // display name (e.g. "Chocolate Thunder – Cone")
  format: FormatId
  formatName: string        // display name of format
  scoopCount: ScoopCount
  flavors: string[]         // flavor ids
  flavorNames: string[]     // display names for receipt/order text
  toppings: string[]        // topping ids
  toppingNames: string[]    // display names for receipt/order text
  price: number             // unit price (includes format + toppings)
  qty: number
  type: CartItemType
}

// ------------------------------------------------------------------
// Cart State shape (used by Zustand store)
// ------------------------------------------------------------------

export interface CartState {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'qty'>) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clearCart: () => void
  itemCount: () => number
  subtotal: () => number
}
