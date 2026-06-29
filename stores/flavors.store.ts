// ============================================================
// SCOOPZZ! — Flavors Store
// Persists to localStorage: 'scoopzz_flavors_v1'
// ============================================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { FLAVORS } from '@/data/flavors'
import type { Flavor, CategoryId } from '@/types/product'

// ------------------------------------------------------------------
// Initial state — all non-seasonal flavors active by default
// ------------------------------------------------------------------

const defaultAvailable = FLAVORS
  .filter((f) => !f.isSeasonal)
  .map((f) => f.id)

const defaultSeasonal: string[] = []
const defaultSoldOut: string[] = []

// ------------------------------------------------------------------
// Store interface
// ------------------------------------------------------------------

interface FlavorsState {
  available: string[]   // flavor ids that are active / on the board
  soldOut: string[]     // flavor ids marked as sold out
  seasonal: string[]    // flavor ids in the seasonal spotlight

  // Actions
  toggleAvailable: (id: string) => void
  toggleSoldOut: (id: string) => void
  addSeasonal: (id: string) => void
  removeSeasonal: (id: string) => void
  setSeasonal: (ids: string[]) => void
  resetToDefaults: () => void

  // Computed helpers (functions so they're always fresh)
  getAvailableFlavors: () => Flavor[]
  getSoldOutFlavors: () => Flavor[]
  getSeasonalFlavors: () => Flavor[]
  getFlavorsByCategory: (category: CategoryId) => Flavor[]
  isAvailable: (id: string) => boolean
  isSoldOut: (id: string) => boolean
  isSeasonal: (id: string) => boolean
}

// ------------------------------------------------------------------
// Store
// ------------------------------------------------------------------

export const useFlavorsStore = create<FlavorsState>()(
  persist(
    (set, get) => ({
      available: defaultAvailable,
      soldOut: defaultSoldOut,
      seasonal: defaultSeasonal,

      // ── Toggle active/inactive ──────────────────────────────────
      toggleAvailable: (id) =>
        set((state) => ({
          available: state.available.includes(id)
            ? state.available.filter((f) => f !== id)
            : [...state.available, id],
          // If being deactivated, remove from soldOut and seasonal too
          soldOut: state.available.includes(id)
            ? state.soldOut.filter((f) => f !== id)
            : state.soldOut,
          seasonal: state.available.includes(id)
            ? state.seasonal.filter((f) => f !== id)
            : state.seasonal,
        })),

      // ── Toggle sold out ─────────────────────────────────────────
      toggleSoldOut: (id) =>
        set((state) => ({
          soldOut: state.soldOut.includes(id)
            ? state.soldOut.filter((f) => f !== id)
            : [...state.soldOut, id],
        })),

      // ── Seasonal management ─────────────────────────────────────
      addSeasonal: (id) =>
        set((state) => ({
          seasonal: state.seasonal.includes(id)
            ? state.seasonal
            : [...state.seasonal, id],
          // Also mark as available when added to seasonal
          available: state.available.includes(id)
            ? state.available
            : [...state.available, id],
        })),

      removeSeasonal: (id) =>
        set((state) => ({
          seasonal: state.seasonal.filter((f) => f !== id),
        })),

      setSeasonal: (ids) =>
        set((state) => ({
          seasonal: ids,
          // Ensure all seasonal are also available
          available: Array.from(new Set([...state.available, ...ids])),
        })),

      // ── Reset ───────────────────────────────────────────────────
      resetToDefaults: () =>
        set({
          available: defaultAvailable,
          soldOut: defaultSoldOut,
          seasonal: defaultSeasonal,
        }),

      // ── Computed helpers ─────────────────────────────────────────
      getAvailableFlavors: () => {
        const { available } = get()
        return FLAVORS.filter((f) => available.includes(f.id))
      },

      getSoldOutFlavors: () => {
        const { soldOut } = get()
        return FLAVORS.filter((f) => soldOut.includes(f.id))
      },

      getSeasonalFlavors: () => {
        const { seasonal } = get()
        return FLAVORS.filter((f) => seasonal.includes(f.id))
      },

      getFlavorsByCategory: (category) => {
        const { available } = get()
        return FLAVORS.filter(
          (f) => f.category === category && available.includes(f.id)
        )
      },

      isAvailable: (id) => get().available.includes(id),
      isSoldOut: (id) => get().soldOut.includes(id),
      isSeasonal: (id) => get().seasonal.includes(id),
    }),
    {
      name: 'scoopzz_flavors_v1',
    }
  )
)
