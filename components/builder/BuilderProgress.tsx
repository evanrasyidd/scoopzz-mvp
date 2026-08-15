'use client'

// ============================================================
// SCOOPZZ! — Builder Progress Bar
// ============================================================

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BuilderStep } from '@/stores/builder.store'

const STEPS: { step: BuilderStep; label: string; short: string }[] = [
  { step: 1, label: 'Pilih Format',  short: 'Format' },
  { step: 2, label: 'Jumlah Scoop',  short: 'Scoop' },
  { step: 3, label: 'Pilih Rasa',    short: 'Rasa' },
  { step: 4, label: 'Tambahan',      short: 'Topping' },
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
                    'w-9 h-9 rounded-full flex items-center justify-center border-2 font-sans font-[800] text-sm transition-colors',
                    isActive
                      ? 'bg-[#F2612F] border-[#F2612F] text-white'
                      : isCompleted
                      ? 'bg-[#B9C849] border-[#B9C849] text-[#191512]'
                      : 'bg-white border-[#D4C9B5] text-[#191512]/35'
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
                    'hidden sm:block font-sans font-[700] text-[11px] uppercase tracking-wider whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-[#F2612F]'
                      : isCompleted
                      ? 'text-[#191512]/60'
                      : 'text-[#191512]/30'
                  )}
                >
                  {label}
                </span>
                <span
                  className={cn(
                    'sm:hidden font-sans font-[700] text-[10px] uppercase tracking-wider whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-[#F2612F]'
                      : isCompleted
                      ? 'text-[#191512]/60'
                      : 'text-[#191512]/30'
                  )}
                >
                  {short}
                </span>
              </button>

              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div className="flex-1 mx-2 sm:mx-3 h-0.5 relative overflow-hidden rounded-full bg-[#D4C9B5]">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-[#B9C849]"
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
