// ============================================================
// SCOOPZZ! — useBuilder Hook
// ============================================================

import { useBuilderStore } from '@/stores/builder.store'

export function useBuilder() {
  const store = useBuilderStore()

  const price = store.calcPrice()
  const canProceed = store.canProceed()

  const stepLabels: Record<number, string> = {
    1: 'Pilih Format',
    2: 'Jumlah Scoop',
    3: 'Pilih Rasa',
    4: 'Tambahan',
  }

  // A step counts as "completed" only once the user has actually
  // moved past it (s < currentStep) AND its input is valid. Using
  // isStepComplete() alone would mark steps as done prematurely —
  // e.g. "Jumlah Scoop" is always valid (default scoopCount = 1) and
  // "Tambahan" is optional, so they'd show a checkmark before ever
  // being reached.
  const completedSteps = [1, 2, 3, 4].filter(
    (s) => s < store.currentStep && store.isStepComplete(s as 1 | 2 | 3 | 4)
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
