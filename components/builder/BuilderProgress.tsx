'use client'

// ============================================================
// SCOOPZZ! — Builder Progress Bar
// ============================================================

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BuilderStep } from '@/stores/builder.store'

const STEPS: { step: BuilderStep; label: string; short: string }[] = [
  { step: 1, label: 'Choose Format', short: 'Format' },
  { step: 2, label: 'Scoop Count',   short: 'Scoops' },
  { step: 3, label: 'Pick Flavors',  short: 'Flavors' },
  { step: 4, label: 'Add Toppings',  short: 'Toppings' },
]

interface BuilderProgressProps {
  currentStep: BuilderStep
  completedSteps: number[]
  onStepClick: (step: BuilderStep) => void
}

export default function BuilderProgress({
  currentStep,
  completedSteps,
  onStepClick,
}: BuilderProgressProps) {
  return (
    <div className="w-full" role="navigation" aria-label="Builder steps">
      {/* Step row */}
      <div className="flex items-center">
        {STEPS.map(({ step, label, short }, i) => {
          const isCompleted = completedSteps.includes(step)
          const isActive    = currentStep === step
          const isPast      = step < currentStep
          const isClickable = isPast || isCompleted

          return (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              {/* Step node */}
              <button
                onClick={() => isClickable && onStepClick(step)}
                disabled={!isClickable}
                className={cn(
                  'relative flex flex-col items-center gap-1.5 group',
                  isClickable ? 'cursor-pointer' : 'cursor-default'
                )}
                aria-current={isActive ? 'step' : undefined}
              >
                {/* Circle */}
                <motion.div
                  animate={{
                    scale: isActive ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    'w-9 h-9 rounded-full flex items-center justify-center border-2 font-nunito font-[800] text-sm transition-colors',
                    isActive
                      ? 'bg-[#FF3EA5] border-[#FF3EA5] text-white'
                      : isCompleted
                      ? 'bg-[#3DFFC0] border-[#3DFFC0] text-[#1A1A2E]'
                      : 'bg-white border-[#E0E0E0] text-[#1A1A2E]/35'
                  )}
                >
                  {isCompleted && !isActive ? (
                    <Check size={15} strokeWidth={3} />
                  ) : (
                    <span>{step}</span>
                  )}
                </motion.div>

                {/* Label */}
                <span
                  className={cn(
                    'hidden sm:block font-nunito font-[700] text-[11px] uppercase tracking-wider whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-[#FF3EA5]'
                      : isCompleted
                      ? 'text-[#1A1A2E]/60'
                      : 'text-[#1A1A2E]/30'
                  )}
                >
                  {label}
                </span>
                <span
                  className={cn(
                    'sm:hidden font-nunito font-[700] text-[10px] uppercase tracking-wider whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-[#FF3EA5]'
                      : isCompleted
                      ? 'text-[#1A1A2E]/60'
                      : 'text-[#1A1A2E]/30'
                  )}
                >
                  {short}
                </span>
              </button>

              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div className="flex-1 mx-2 sm:mx-3 h-0.5 relative overflow-hidden rounded-full bg-[#E0E0E0]">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-[#3DFFC0]"
                    initial={{ width: 0 }}
                    animate={{ width: step < currentStep ? '100%' : '0%' }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
