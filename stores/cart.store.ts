// ============================================================
// SCOOPZZ! — Cart Store (in-memory, clears on reload)
// ============================================================

import { create } from 'zustand'
import type { CartItem } from '@/types/cart'

// ------------------------------------------------------------------
// Store interface
// ------------------------------------------------------------------

interface CartStore {
  items: CartItem[]

  // Actions
  addItem: (item: Omit<CartItem, 'qty'> & { qty?: number }) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clearCart: () => void

  // Computed (as functions — always fresh)
  itemCount: () => number
  subtotal: () => number
}

// ------------------------------------------------------------------
// Store
// ------------------------------------------------------------------

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  // ── Add item ────────────────────────────────────────────────────
  // If an identical item exists (same id), just increment qty
  addItem: (item) => {
    const qty = item.qty ?? 1
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + qty } : i
          ),
        }
      }
      return {
        items: [...state.items, { ...item, qty }],
      }
    })
  },

  // ── Remove item ──────────────────────────────────────────────────
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),

  // ── Update quantity ──────────────────────────────────────────────
  // qty <= 0 removes the item
  updateQty: (id, qty) => {
    if (qty <= 0) {
      get().removeItem(id)
      return
    }
    set((state) => ({
      items: state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
    }))
  },

  // ── Clear cart ───────────────────────────────────────────────────
  clearCart: () => set({ items: [] }),

  // ── Computed ─────────────────────────────────────────────────────
  itemCount: () =>
    get().items.reduce((total, item) => total + item.qty, 0),

  subtotal: () =>
    get().items.reduce((total, item) => total + item.price * item.qty, 0),
}))
