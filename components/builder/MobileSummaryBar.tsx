'use client'

// ============================================================
// SCOOPZZ! — Mobile Summary Bar (Builder)
// ============================================================
// Always-visible price + progress context on mobile, where the
// full BuilderSummary sidebar is hidden. Prevents the builder flow
// from feeling "empty" when scrolled past the step content.

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ShoppingBag, Check } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { getFlavorById } from '@/data/flavors'
import type { BuilderStep } from '@/stores/builder.store'

interface MobileSummaryBarProps {
  currentStep: BuilderStep
  price: number
  flavors: string[]
  scoopCount: number
  canProceed: boolean
  isReadyToAdd: boolean
  added: boolean
  onNext: () => void
  onAddToCart: () => void
}

export default function MobileSummaryBar({
  currentStep,
  price,
  flavors,
  scoopCount,
  canProceed,
  isReadyToAdd,
  added,
  onNext,
  onAddToCart,
}: MobileSummaryBarProps) {
  const filledCount = flavors.filter(Boolean).length
  const flavorPreview = flavors
    .map((id) => (id ? getFlavorById(id)?.name : null))
    .filter(Boolean)
    .join(' + ')

  return (
    <div className="lg:hidden sticky bottom-0 left-0 right-0 -mx-4 sm:-mx-6 mt-8 bg-[#F7F2E9] border-t border-[#D4C9B5] px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-30">
      <div className="flex items-center justify-between gap-3">
        {/* Live price + context */}
        <div className="min-w-0 flex-1">
          <p className="font-display text-[24px] text-[#F2612F] leading-none">
            {formatPrice(price)}
          </p>
          <p className="font-sans text-[11px] text-[#191512]/70 truncate">
            {flavorPreview || `${scoopCount} scoop · ${filledCount}/${flavors.length} rasa dipilih`}
          </p>
        </div>

        {/* CTA */}
        {currentStep < 4 ? (
          <button
            onClick={onNext}
            disabled={!canProceed}
            className={cn(
              'flex-shrink-0 flex items-center gap-1.5 px-5 py-3 rounded-[10px] font-sans font-[800] text-sm transition-colors',
              canProceed
                ? 'bg-[#F2612F] text-white'
                : 'bg-[#EFE6D4] text-[#9E8D74] cursor-not-allowed'
            )}
          >
            Lanjut
            <ChevronRight size={15} />
          </button>
        ) : (
          <motion.button
            onClick={onAddToCart}
            disabled={!isReadyToAdd || added}
            whileTap={isReadyToAdd ? { scale: 0.97 } : {}}
            className={cn(
              'flex-shrink-0 flex items-center gap-1.5 px-5 py-3 rounded-[10px] font-sans font-[800] text-sm transition-colors',
              added
                ? 'bg-[#B9C849] text-[#191512]'
                : isReadyToAdd
                ? 'bg-[#F2612F] text-white'
                : 'bg-[#EFE6D4] text-[#9E8D74] cursor-not-allowed'
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={added ? 'added' : 'add'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5"
              >
                {added ? (
                  <>
                    <Check size={14} strokeWidth={3} />
                    Ditambahkan!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={14} />
                    Masuk Keranjang
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        )}
      </div>
    </div>
  )
}
