// ============================================================
// SCOOPZZ! — useBuilder Hook
// ============================================================

import { useBuilderStore } from '@/stores/builder.store'

export function useBuilder() {
  const store = useBuilderStore()

  const price = store.calcPrice()
  const canProceed = store.canProceed()

  const stepLabels: Record<number, string> = {
    1: 'Choose Format',
    2: 'Pick Scoops',
    3: 'Pick Flavors',
    4: 'Add Toppings',
  }

  const completedSteps = [1, 2, 3, 4].filter((s) =>
    store.isStepComplete(s as 1 | 2 | 3 | 4)
  )

  return {
    // State
    currentStep: store.currentStep,
    format: store.format,
    scoopCount: store.scoopCount,
    flavors: store.flavors,
    toppings: store.toppings,
    price,
    canProceed,
    completedSteps,
    stepLabels,

    // Actions
    goToStep: store.goToStep,
    nextStep: store.nextStep,
    prevStep: store.prevStep,
    setFormat: store.setFormat,
    setScoopCount: store.setScoopCount,
    setFlavor: store.setFlavor,
    clearFlavor: store.clearFlavor,
    toggleTopping: store.toggleTopping,
    clearToppings: store.clearToppings,
    addToCart: store.addToCart,
    reset: store.reset,
  }
}
