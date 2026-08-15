'use client'

// ============================================================
// SCOOPZZ! — Scoop Builder Page
// ============================================================

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import BuilderProgress  from '@/components/builder/BuilderProgress'
import FormatSelector   from '@/components/builder/FormatSelector'
import ScoopCount       from '@/components/builder/ScoopCount'
import FlavorPicker     from '@/components/builder/FlavorPicker'
import ToppingPicker    from '@/components/builder/ToppingPicker'
import BuilderSummary   from '@/components/builder/BuilderSummary'
import MobileSummaryBar from '@/components/builder/MobileSummaryBar'
import { useBuilder }   from '@/hooks/useBuilder'
import { FORMAT_MAP }   from '@/data/formats'
import type { BuilderStep } from '@/stores/builder.store'

const STEP_VARIANTS = {
  enter:  { opacity: 0, x: 24  },
  center: { opacity: 1, x: 0   },
  exit:   { opacity: 0, x: -24 },
}

export default function BuilderPage() {
  const builder = useBuilder()
  const router = useRouter()
  const [added, setAdded] = useState(false)

  const formatPriceAdd = builder.format
    ? (FORMAT_MAP[builder.format]?.basePriceAdd ?? 0)
    : 0

  const isReadyToAdd =
    builder.completedSteps.includes(1) &&
    builder.completedSteps.includes(2) &&
    builder.completedSteps.includes(3)

  function handleAddToCart() {
    const success = builder.addToCart()
    if (success) {
      setAdded(true)
      setTimeout(() => {
        setAdded(false)
        router.push('/cart')
      }, 1000)
    }
  }

  function renderStep() {
    switch (builder.currentStep) {
      case 1:
        return (
          <FormatSelector
            selected={builder.format}
            onSelect={builder.setFormat}
          />
        )
      case 2:
        return (
          <ScoopCount
            selected={builder.scoopCount}
            onSelect={builder.setScoopCount}
            formatPriceAdd={formatPriceAdd}
          />
        )
      case 3:
        return (
          <FlavorPicker
            scoopCount={builder.scoopCount}
            selectedFlavors={builder.flavors}
            onFlavorChange={builder.setFlavor}
            onFlavorClear={builder.clearFlavor}
          />
        )
      case 4:
        return (
          <ToppingPicker
            selectedToppings={builder.toppings}
            onToggle={builder.toggleTopping}
            onClear={builder.clearToppings}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#EDE7DC]">
      {/* Page header */}
      <div className="bg-[#F2612F] py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div aria-hidden="true" className="halftone absolute inset-0 opacity-20" />
        <div className="relative max-w-7xl mx-auto">
          <p className="inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-2">
            Racik Sendiri
          </p>
          <h1 className="font-display text-[52px] sm:text-[64px] text-[#191512] leading-[0.9]">
            RACIK ES KRIM
          </h1>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-[#F7F2E9] border-b-2 border-[#191512] px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto">
          <BuilderProgress
            currentStep={builder.currentStep}
            completedSteps={builder.completedSteps}
            onStepClick={(step) => builder.goToStep(step as BuilderStep)}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 lg:gap-10 items-start">
          {/* Step content */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={builder.currentStep}
                variants={STEP_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>

            {/* Mobile sticky summary bar — always shows live price */}
            <MobileSummaryBar
              currentStep={builder.currentStep}
              price={builder.price}
              flavors={builder.flavors}
              scoopCount={builder.scoopCount}
              canProceed={builder.canProceed}
              isReadyToAdd={isReadyToAdd}
              added={added}
              onNext={builder.nextStep}
              onAddToCart={handleAddToCart}
            />
          </div>

          {/* Sticky summary sidebar — desktop only */}
          <div className="hidden lg:block">
            <BuilderSummary
              currentStep={builder.currentStep}
              format={builder.format}
              scoopCount={builder.scoopCount}
              flavors={builder.flavors}
              toppings={builder.toppings}
              price={builder.price}
              canProceed={builder.canProceed}
              isStepComplete={(s) => builder.completedSteps.includes(s)}
              onNext={builder.nextStep}
              onAddToCart={builder.addToCart}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
