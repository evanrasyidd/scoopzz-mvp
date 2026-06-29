// ============================================================
// SCOOPZZ! — useFlavors Hook
// ============================================================

import { useFlavorsStore } from '@/stores/flavors.store'
import type { CategoryId } from '@/types/product'

export function useFlavors() {
  const store = useFlavorsStore()

  return {
    // Raw state
    available: store.available,
    soldOut: store.soldOut,
    seasonal: store.seasonal,

    // Computed lists
    availableFlavors: store.getAvailableFlavors(),
    soldOutFlavors: store.getSoldOutFlavors(),
    seasonalFlavors: store.getSeasonalFlavors(),

    // Per-category
    getByCategory: (cat: CategoryId) => store.getFlavorsByCategory(cat),

    // Status checks
    isAvailable: store.isAvailable,
    isSoldOut: store.isSoldOut,
    isSeasonal: store.isSeasonal,

    // Admin actions
    toggleAvailable: store.toggleAvailable,
    toggleSoldOut: store.toggleSoldOut,
    addSeasonal: store.addSeasonal,
    removeSeasonal: store.removeSeasonal,
    setSeasonal: store.setSeasonal,
    resetToDefaults: store.resetToDefaults,
  }
}
