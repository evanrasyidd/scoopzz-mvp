// ============================================================
// SCOOPZZ! — Scoop Builder Store (in-memory)
// ============================================================

import { create } from 'zustand'
import { nanoid } from 'nanoid'
import type { FormatId, ScoopCount } from '@/types/product'
import type { CartItem } from '@/types/cart'
import { SCOOP_PRICES } from '@/types/product'
import { FORMAT_MAP } from '@/data/formats'
import { getFlavorById } from '@/data/flavors'
import { getToppingsByIds, calcToppingTotal } from '@/data/toppings'
import { useCartStore } from '@/stores/cart.store'

// ------------------------------------------------------------------
// Builder steps
// ------------------------------------------------------------------

export type BuilderStep = 1 | 2 | 3 | 4

// ------------------------------------------------------------------
// Store interface
// ------------------------------------------------------------------

interface BuilderStore {
  // State
  currentStep: BuilderStep
  format: FormatId | null
  scoopCount: ScoopCount
  flavors: string[]    // array of flavor ids, length === scoopCount
  toppings: string[]   // array of topping ids (toggleable)

  // Step navigation
  goToStep: (step: BuilderStep) => void
  nextStep: () => void
  prevStep: () => void

  // Format
  setFormat: (format: FormatId) => void

  // Scoop count — adjusts flavors array length accordingly
  setScoopCount: (count: ScoopCount) => void

  // Flavors — set specific slot
  setFlavor: (slot: number, flavorId: string) => void
  clearFlavor: (slot: number) => void

  // Toppings
  toggleTopping: (toppingId: string) => void
  clearToppings: () => void

  // Computed
  calcPrice: () => number
  isStepComplete: (step: BuilderStep) => boolean
  canProceed: () => boolean  // can proceed from current step

  // Finalize
  buildCartItem: () => CartItem | null
  addToCart: () => boolean   // returns true on success
  reset: () => void
}

// ------------------------------------------------------------------
// Default state
// ------------------------------------------------------------------

const defaultState = {
  currentStep: 1 as BuilderStep,
  format: null as FormatId | null,
  scoopCount: 1 as ScoopCount,
  flavors: [''],  // one empty slot for single scoop
  toppings: [] as string[],
}

// ------------------------------------------------------------------
// Store
// ------------------------------------------------------------------

export const useBuilderStore = create<BuilderStore>((set, get) => ({
  ...defaultState,

  // ── Navigation ───────────────────────────────────────────────────
  goToStep: (step) => set({ currentStep: step }),

  nextStep: () =>
    set((state) => ({
      currentStep: Math.min(state.currentStep + 1, 4) as BuilderStep,
    })),

  prevStep: () =>
    set((state) => ({
      currentStep: Math.max(state.currentStep - 1, 1) as BuilderStep,
    })),

  // ── Format ───────────────────────────────────────────────────────
  setFormat: (format) => set({ format }),

  // ── Scoop count ──────────────────────────────────────────────────
  setScoopCount: (count) =>
    set((state) => {
      const current = state.flavors
      // Resize flavors array to match new count
      const next = Array.from({ length: count }, (_, i) => current[i] ?? '')
      return { scoopCount: count, flavors: next }
    }),

  // ── Flavors ──────────────────────────────────────────────────────
  setFlavor: (slot, flavorId) =>
    set((state) => {
      const next = [...state.flavors]
      next[slot] = flavorId
      return { flavors: next }
    }),

  clearFlavor: (slot) =>
    set((state) => {
      const next = [...state.flavors]
      next[slot] = ''
      return { flavors: next }
    }),

  // ── Toppings ─────────────────────────────────────────────────────
  toggleTopping: (toppingId) =>
    set((state) => ({
      toppings: state.toppings.includes(toppingId)
        ? state.toppings.filter((t) => t !== toppingId)
        : [...state.toppings, toppingId],
    })),

  clearToppings: () => set({ toppings: [] }),

  // ── Price calculation ─────────────────────────────────────────────
  calcPrice: () => {
    const { format, scoopCount, toppings } = get()
    const scoopPrice = SCOOP_PRICES[scoopCount]
    const formatPrice = format ? (FORMAT_MAP[format]?.basePriceAdd ?? 0) : 0
    const toppingPrice = calcToppingTotal(toppings)
    return scoopPrice + formatPrice + toppingPrice
  },

  // ── Step completion checks ────────────────────────────────────────
  isStepComplete: (step) => {
    const { format, scoopCount, flavors } = get()
    switch (step) {
      case 1: return format !== null
      case 2: return scoopCount >= 1
      case 3: return flavors.every((f) => f !== '') && flavors.length === scoopCount
      case 4: return true  // toppings are optional
      default: return false
    }
  },

  canProceed: () => {
    const { currentStep } = get()
    return get().isStepComplete(currentStep)
  },

  // ── Build CartItem ────────────────────────────────────────────────
  buildCartItem: () => {
    const { format, scoopCount, flavors, toppings } = get()
    if (!format || flavors.some((f) => !f)) return null

    const formatData = FORMAT_MAP[format]
    const flavorNames = flavors
      .map((id) => getFlavorById(id)?.name ?? id)
    const toppingNames = getToppingsByIds(toppings).map((t) => t.name)

    const name = flavorNames.join(' + ')

    return {
      id: nanoid(8),
      name,
      format,
      formatName: formatData?.name ?? format,
      scoopCount,
      flavors,
      flavorNames,
      toppings,
      toppingNames,
      price: get().calcPrice(),
      qty: 1,
      type: 'builder' as const,
    }
  },

  // ── Add to cart ───────────────────────────────────────────────────
  addToCart: () => {
    const item = get().buildCartItem()
    if (!item) return false
    useCartStore.getState().addItem(item)
    get().reset()
    return true
  },

  // ── Reset ─────────────────────────────────────────────────────────
  reset: () => set({ ...defaultState, flavors: [''] }),
}))
